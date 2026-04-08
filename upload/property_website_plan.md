# Property Dealing Website Plan (Inspired by 99acres)

## 1. Product Vision
Build a marketplace similar to 99acres where:
- Sellers list properties
- Buyers explore and enquire
- Admin controls trust, approvals, and transactions

---

## 2. Core Roles & Responsibilities

### Admin
- Manage Users (CRUD)
- Approve/Reject Seller Property Requests
- Manage All Properties (edit/delete/status)
- Handle Buyer Enquiries
- Contact Buyers & Sellers
- Mark property lifecycle (Available / Sold / Pending)

### Seller
- Register/Login
- Create Property Listing (request-based approval)
- Edit/Delete Own Listings
- View status of listings

### Buyer
- Register/Login
- Browse/Search Properties
- View detailed property pages
- Contact Admin (NOT seller directly)

---

## 3. Data Models

### User
- id
- name
- email
- phone
- password
- role (admin / seller / buyer)
- created_at

### Property
- id
- title
- price
- bhk
- location (society/building)
- address
- area_sqm
- facing
- overlooking
- property_age
- description
- status (pending / approved / rejected / sold)
- seller_id
- created_at

### Furnishing
- wardrobe_count
- water_purifier
- fans
- exhaust_fan
- lights
- modular_kitchen
- chimney
- ac
- bed
- dining_table
- geyser
- microwave
- fridge
- sofa
- stove
- tv
- washing_machine

### Facilities
- covered_parking
- open_parking
- corner_property
- gated_society
- vastu_compliant
- power_backup
- piped_gas

### PropertyImages
- id
- property_id
- image_url

### Enquiry
- id
- buyer_id
- property_id
- message
- status (new / contacted / closed)

---

## 4. System Flow

### Buyer Flow
1. Login/Register
2. Land on Homepage (search-heavy UI)
3. Apply filters:
   - Budget
   - Location
   - BHK
4. Browse listing cards
5. Click property → View details page
6. Contact Admin:
   - Enquiry Form
   - WhatsApp
   - Call button

### Seller Flow
1. Login/Register
2. Dashboard
3. Add Property:
   - Fill all details
   - Upload images
4. Submit → Status = Pending
5. Track approval/rejection

### Admin Flow

#### Buyer Handling
- View enquiries
- Contact buyer
- Update enquiry status

#### Seller Handling
- View property requests
- Contact seller
- Approve / Reject

#### Property Management
- Edit property
- Delete property
- Change status

#### User Management
- Activate / deactivate users

---

## 5. UI Breakdown (Strictly based on 99acres patterns)

### Homepage (CRITICAL)
- Top Navigation Bar:
  - Logo (left)
  - Buy | Rent | Commercial
  - Login/Register (right)
- Hero Section:
  - Large search bar (center)
  - Tabs: Buy / Rent / PG
- Filters (below search):
  - Location input (auto-suggest)
  - Budget dropdown
  - Property type (flat, house, plot)
- Featured listings (cards grid)

---

### Property Card (Listing Page)
Each card must include:
- Property Image (top)
- Price (bold, large)
- BHK + Area
- Location (society name)
- Short features (2-3 highlights)
- CTA: “View Details”

---

### Property Details Page (High Conversion Page)

Sections:

#### 1. Top Section
- Image gallery slider
- Price + BHK + Location
- Buttons:
  - Contact Admin
  - WhatsApp
  - Call

#### 2. Key Details
- Area
- Facing
- Age
- Overlooking

#### 3. Furnishing
Display in checklist/grid:
- Wardrobe: 2
- Fan: Yes
- AC: No
(Visual icons preferred)

#### 4. Facilities
Checklist with icons:
- Parking
- Power backup
- Gated society

#### 5. Description
Long text

---

### Seller Dashboard
- Sidebar:
  - My Properties
  - Add Property
  - Status
- Main Panel:
  - Table of listings
  - Status badges (Pending/Approved)

---

### Admin Dashboard
- Sidebar:
  - Users
  - Properties
  - Requests
  - Enquiries
- Data tables with filters
- Action buttons (Approve/Reject/Edit/Delete)

---

## 6. Backend Architecture

### Tech Stack (Recommended)
- Backend: Django + Django REST Framework
- Frontend: Angular (you already know it)
- Database: MongoDB (your preference)
- Storage: AWS S3 / Azure Blob

---

## 7. APIs (Core)

### Auth
- POST /register
- POST /login

### Properties
- GET /properties
- POST /properties (seller)
- PUT /properties/:id (admin)
- DELETE /properties/:id

### Enquiries
- POST /enquiry
- GET /admin/enquiries

### Admin
- GET /users
- PUT /users/:id/status

---

## 8. Critical Observations (Read Carefully)

- Blocking direct buyer-seller contact = control + monetization (good move)
- Approval system = prevents spam (necessary)
- BUT:
  - No payment flow → weak business model
  - No recommendation engine → poor UX long-term
  - No map integration → amateur product

If you stop at this level, you're building a CLONE, not a BUSINESS.

---

## 9. What You Should Do Next (No Excuses)

1. Finalize DB schema
2. Build APIs (Django DRF)
3. Connect Angular UI
4. Implement approval workflow FIRST
5. Then build search/filter
6. Then UI polish

---

## 10. Brutal Reality Check

This is NOT hard technically.

The hard part is:
- Getting listings
- Getting users
- Trust

If you don't solve those, this is just another dead project.
