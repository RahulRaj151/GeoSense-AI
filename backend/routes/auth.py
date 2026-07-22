from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from jose import JWTError, jwt
from passlib.context import CryptContext
from pydantic import BaseModel, EmailStr
from typing import Optional

from backend.database import get_db
from backend.models.user import User
from backend.config import settings

router = APIRouter(
  prefix="/auth",
  tags=["authentication"]
)

# Password hashing configuration
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/auth/token")

class UserCreate(BaseModel):
  username: str
  email: EmailStr
  password: str
  role: Optional[str] = "Citizen" # Citizen, Government, Admin

class UserResponse(BaseModel):
  id: int
  username: str
  email: str
  role: str
  is_active: bool

  class Config:
    from_attributes = True

class Token(BaseModel):
  access_token: str
  token_type: str
  role: str

def verify_password(plain_password, hashed_password):
  return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
  return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
  to_encode = data.copy()
  if expires_delta:
    expire = datetime.utcnow() + expires_delta
  else:
    expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
  to_encode.update({"exp": expire})
  encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
  return encoded_jwt

@router.post("/signup", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def signup(user_in: UserCreate, db: Session = Depends(get_db)):
  # Check if user already exists
  db_user = db.query(User).filter((User.username == user_in.username) | (User.email == user_in.email)).first()
  if db_user:
    raise HTTPException(
      status_code=status.HTTP_400_BAD_REQUEST,
      detail="Username or email already registered"
    )
  
  # Validate role
  if user_in.role not in ["Admin", "Citizen", "Government"]:
    raise HTTPException(
      status_code=status.HTTP_400_BAD_REQUEST,
      detail="Invalid credential role"
    )

  hashed_pwd = get_password_hash(user_in.password)
  new_user = User(
    username=user_in.username,
    email=user_in.email,
    hashed_password=hashed_pwd,
    role=user_in.role
  )
  db.add(new_user)
  db.commit()
  db.refresh(new_user)
  return new_user

@router.post("/token", response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
  user = db.query(User).filter(User.username == form_data.username).first()
  if not user or not verify_password(form_data.password, user.hashed_password):
    raise HTTPException(
      status_code=status.HTTP_401_UNAUTHORIZED,
      detail="Incorrect username or password",
      headers={"WWW-Authenticate": "Bearer"},
    )
  
  if not user.is_active:
    raise HTTPException(status_code=400, detail="Inactive user")

  access_token = create_access_token(
    data={"sub": user.username, "role": user.role}
  )
  return {"access_token": access_token, "token_type": "bearer", "role": user.role}

# Dependency helper to validate users in endpoints
def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
  credentials_exception = HTTPException(
    status_code=status.HTTP_401_UNAUTHORIZED,
    detail="Could not validate credentials",
    headers={"WWW-Authenticate": "Bearer"},
  )
  try:
    payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
    username: str = payload.get("sub")
    if username is None:
      raise credentials_exception
  except JWTError:
    raise credentials_exception
  
  user = db.query(User).filter(User.username == username).first()
  if user is None:
    raise credentials_exception
  return user
