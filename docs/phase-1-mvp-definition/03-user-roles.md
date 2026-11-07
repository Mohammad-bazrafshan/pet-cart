# PetCard – User Roles and Responsibilities

## 1. Introduction

PetCard uses a Role-Based Access Control (RBAC) approach to manage access to platform features.

The platform defines six primary user roles:

1. Owner
2. Veterinarian
3. Clinic
4. Trainer
5. Walker
6. Admin

## 2. User Roles

### 2.1 Pet Owner (Owner)

Pet owners are the primary users of PetCard.

Responsibilities:
- Register and manage pet profiles.
- View pet healthcare records.
- Manage vaccination and medication records.
- Track pet weight and medical visits.
- Create and manage healthcare reminders.
- Request veterinary appointments.
- Browse available pet-related services.
- Request trainer and walker services.

### 2.2 Veterinarian

Veterinarians provide veterinary healthcare services through PetCard.

Responsibilities:
- Manage veterinarian profile information.
- Submit cooperation requests to clinics.
- View cooperation request status.
- Access assigned clinic workflows after approval.
- Manage veterinary appointments.
- Record veterinary visits and medical information.

**Important:** Having the veterinarian role does not automatically establish an association with a clinic.

### 2.3 Veterinary Clinic (Clinic)

Clinics manage veterinary services and coordinate their activities.

Responsibilities:
- Manage clinic profile information.
- Review veterinarian cooperation requests.
- Approve or reject cooperation requests.
- Manage associated veterinarians.
- Manage available appointment times.
- Manage clinic appointments.

### 2.4 Pet Trainer (Trainer)

Trainers provide animal training services through PetCard.

Responsibilities:
- Create and manage a trainer profile.
- Submit a cooperation request to the platform.
- Manage service information and pricing.
- Receive and manage customer service requests.
- Provide animal training services after approval.

### 2.5 Pet Walker (Walker)

Walkers provide pet walking services through PetCard.

Responsibilities:
- Create and manage a walker profile.
- Submit a cooperation request to the platform.
- Manage service information and pricing.
- Receive and manage customer service requests.
- Provide pet walking services after approval.

### 2.6 Administrator (Admin)

Administrators manage the overall platform.

Responsibilities:
- Manage platform users.
- Manage clinic information.
- Review provider registration and cooperation requests.
- Monitor platform activities.
- Manage platform-level operations.

## 3. Role-Based Access Overview

| Feature | Owner | Veterinarian | Clinic | Trainer | Walker | Admin |
|---|---|---|---|---|---|---|
| Manage personal profile | Yes | Yes | Yes | Yes | Yes | Yes |
| Manage pet profiles | Yes | No | No | No | No | Administrative |
| Manage healthcare records | Yes | Authorized | Authorized | No | No | Administrative |
| Manage reminders | Yes | No | No | No | No | No |
| Veterinary appointments | Request | Manage | Manage | No | No | No |
| Clinic cooperation | No | Submit | Review | No | No | Monitor |
| Training services | Request | No | No | Provide | No | Monitor |
| Walking services | Request | No | No | No | Provide | Monitor |
| Manage platform users | No | No | No | No | No | Yes |

## 4. Authentication and Authorization

PetCard separates authentication from authorization.

- Authentication verifies user identity.
- Authorization determines access to resources and operations.
- Protected routes and API endpoints enforce role-based permissions.

## 5. Provider Approval Workflow

Trainer and Walker accounts require an approval process before providing services.

1. The user registers or creates a provider profile.
2. The user submits a cooperation request.
3. The administrator reviews the request.
4. The administrator approves or rejects the request.
5. Approved providers can access their authorized service-related features.

## 6. Veterinarian-Clinic Cooperation Workflow

1. A veterinarian creates an account.
2. The veterinarian submits a cooperation request to a clinic.
3. The clinic reviews the request.
4. The clinic approves or rejects the request.
5. Upon approval, the veterinarian becomes associated with that clinic.
6. The veterinarian receives access to authorized clinic workflows.

## 7. Conclusion

The six-role architecture separates the responsibilities of pet owners, veterinary professionals, clinics, trainers, walkers, and administrators.

It provides a foundation for managing pet healthcare and additional pet-related services through one centralized platform.