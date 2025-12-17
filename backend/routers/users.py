"""
User management endpoints
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

router = APIRouter()


class UserCreate(BaseModel):
    email: str
    name: str
    role: str
    institution: str


class UserResponse(BaseModel):
    id: int
    email: str
    name: str
    role: str
    institution: str
    created_at: datetime
    is_active: bool

    class Config:
        from_attributes = True


# Mock data for demo
USERS = [
    {
        "id": 1,
        "email": "dr.chen@singhealth.com",
        "name": "Dr. Wei Chen",
        "role": "Principal Investigator",
        "institution": "SingHealth",
        "created_at": datetime(2024, 1, 15),
        "is_active": True
    },
    {
        "id": 2,
        "email": "sarah.tan@nus.edu.sg",
        "name": "Dr. Sarah Tan",
        "role": "Senior Researcher",
        "institution": "NUS",
        "created_at": datetime(2024, 2, 20),
        "is_active": True
    },
    {
        "id": 3,
        "email": "michael.wong@duke-nus.edu.sg",
        "name": "Michael Wong",
        "role": "Bioinformatician",
        "institution": "Duke-NUS",
        "created_at": datetime(2024, 3, 10),
        "is_active": True
    },
    {
        "id": 4,
        "email": "lisa.kumar@a-star.edu.sg",
        "name": "Lisa Kumar",
        "role": "PhD Student",
        "institution": "A*STAR",
        "created_at": datetime(2024, 4, 5),
        "is_active": True
    }
]


@router.get("/", response_model=List[UserResponse])
async def get_users():
    """Get all users"""
    return USERS


@router.get("/{user_id}", response_model=UserResponse)
async def get_user(user_id: int):
    """Get user by ID"""
    for user in USERS:
        if user["id"] == user_id:
            return user
    raise HTTPException(status_code=404, detail="User not found")


@router.post("/", response_model=UserResponse)
async def create_user(user: UserCreate):
    """Create a new user"""
    new_user = {
        "id": len(USERS) + 1,
        "email": user.email,
        "name": user.name,
        "role": user.role,
        "institution": user.institution,
        "created_at": datetime.now(),
        "is_active": True
    }
    USERS.append(new_user)
    return new_user

