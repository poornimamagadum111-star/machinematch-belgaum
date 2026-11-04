
from typing import List, Optional
from pathlib import Path
from uuid import uuid4

from fastapi import (
    FastAPI,
    File,
    Form,
    UploadFile,
    HTTPException
)
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field


app = FastAPI(
    title="MachineMatch Belagavi API",
    description="Connecting manufacturing buyers with factories in Belagavi",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# STORAGE

factories = []
requirements = []

BASE_DIR = Path(__file__).resolve().parent
UPLOAD_DIR = BASE_DIR / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

ALLOWED_EXTENSIONS = {".pdf", ".png", ".jpg", ".jpeg"}
MAX_FILE_SIZE = 10 * 1024 * 1024


# FACTORY MODEL

class Factory(BaseModel):
    company_name: str = Field(min_length=2)
    contact_person: str = Field(min_length=2)
    email: EmailStr
    phone: str = Field(min_length=10)
    location: str = Field(min_length=2)
    processes: List[str]
    machines: List[str]
    monthly_capacity: int = Field(gt=0)


# BUYER REQUIREMENT MODEL

class BuyerRequirement(BaseModel):
    buyer_name: str = Field(min_length=2)
    company_name: Optional[str] = None
    email: EmailStr
    phone: str = Field(min_length=10)

    product_name: str = Field(min_length=2)
    description: str = Field(min_length=10)
    material: str = Field(min_length=2)
    manufacturing_process: str = Field(min_length=2)

    quantity: int = Field(gt=0)
    delivery_location: str = Field(min_length=2)
    delivery_timeline: str = Field(min_length=2)

    drawing_file_name: Optional[str] = None


# HOME API

@app.get("/")
def home():
    return {
        "message": "Welcome to MachineMatch Belagavi API!",
        "status": "Running"
    }


# FACTORY APIs

@app.post("/factories", status_code=201)
def register_factory(factory: Factory):
    factory_data = factory.model_dump()

    factory_data["id"] = len(factories) + 1
    factory_data["verified"] = False

    factories.append(factory_data)

    return {
        "message": "Factory registered successfully",
        "factory": factory_data
    }


@app.get("/factories")
def get_factories():
    return {
        "total": len(factories),
        "factories": factories
    }


# BUYER REQUIREMENT APIs

@app.post("/requirements", status_code=201)
async def submit_requirement(
    buyer_name: str = Form(...),
    company_name: Optional[str] = Form(None),
    email: str = Form(...),
    phone: str = Form(...),
    product_name: str = Form(...),
    description: str = Form(...),
    material: str = Form(...),
    manufacturing_process: str = Form(...),
    quantity: int = Form(...),
    delivery_location: str = Form(...),
    delivery_timeline: str = Form(...),
    drawing: Optional[UploadFile] = File(None),
):

    # Validate buyer information

    requirement = BuyerRequirement(
        buyer_name=buyer_name,
        company_name=company_name,
        email=email,
        phone=phone,
        product_name=product_name,
        description=description,
        material=material,
        manufacturing_process=manufacturing_process,
        quantity=quantity,
        delivery_location=delivery_location,
        delivery_timeline=delivery_timeline
    )

    drawing_file_name = None
    drawing_storage_name = None

    # Process optional drawing

    if drawing and drawing.filename:

        original_name = Path(drawing.filename).name
        extension = Path(original_name).suffix.lower()

        if extension not in ALLOWED_EXTENSIONS:
            raise HTTPException(
                status_code=400,
                detail="Only PDF, PNG, JPG and JPEG files are allowed."
            )

        file_content = await drawing.read(MAX_FILE_SIZE + 1)

        if len(file_content) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=400,
                detail="Drawing must be smaller than 10 MB."
            )

        drawing_file_name = original_name
        drawing_storage_name = f"{uuid4().hex}{extension}"

        file_path = UPLOAD_DIR / drawing_storage_name
        file_path.write_bytes(file_content)

    # Save requirement

    requirement_data = requirement.model_dump()

    requirement_data["id"] = len(requirements) + 1
    requirement_data["status"] = "Pending"
    requirement_data["drawing_file_name"] = drawing_file_name
    requirement_data["drawing_storage_name"] = drawing_storage_name

    requirements.append(requirement_data)

    return {
        "message": "Requirement submitted successfully",
        "requirement": requirement_data
    }


@app.get("/requirements")
def get_requirements():
    return {
        "total": len(requirements),
        "requirements": requirements
    }
