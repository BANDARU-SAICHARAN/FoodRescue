# 🍃 FoodRescue AI – Smart Food Waste Management Platform

**FoodRescue AI** is a full-stack food waste management and redistribution platform designed to reduce food wastage by connecting food donors, NGOs, and volunteers.

The platform enables restaurants, hotels, supermarkets, and other food businesses to donate surplus food to NGOs and organizations that can distribute it to people in need.

By simplifying food donation, request management, and food redistribution, FoodRescue AI aims to reduce food waste and promote a more sustainable community.

---

## 📌 Problem Statement

A significant amount of edible food is wasted by restaurants, hotels, supermarkets, and other food businesses every day.

At the same time, many communities and people in need lack access to sufficient food.

The major challenges include:

- Lack of coordination between food donors and NGOs.
- Difficulty identifying available surplus food.
- Delays in food redistribution.
- Lack of a centralized food donation management system.
- Limited visibility into donation and request status.

**FoodRescue AI addresses these challenges through a centralized digital platform that connects food donors with NGOs.**

## 🎯 Project Objectives

- Reduce food wastage through surplus food redistribution.
- Connect food donors with NGOs.
- Simplify food donation and request management.
- Provide real-time visibility into available food donations.
- Track food requests and their approval status.
- Build a scalable platform for sustainable food management.

## ✨ Key Features

### 1. User Authentication
- Secure user authentication using Clerk.
- User registration and sign-in.
- Role-based onboarding.
- Separate access for donors and NGOs.

### 2. Donor Dashboard
- Register food donations.
- Add food name, category, quantity, pickup deadline, and address.
- Automatically associate donations with the donor's organization.
- View personal food donations.
- View incoming NGO requests.
- Approve or reject food requests.
- Mark approved requests as completed.

### 3. NGO Dashboard
- View available food donations.
- Browse food categories and quantities.
- View donor and pickup location details.
- Request food by specifying the required quantity.
- Track food request status.
- View request history.

### 4. Food Request Management
- Automatic food quantity reservation when an NGO submits a request.
- Request status tracking:
  - PENDING
  - APPROVED
  - REJECTED
  - COMPLETED
- Restore reserved quantity when a request is rejected.

### 5. Database Management
- PostgreSQL database.
- Prisma ORM for database operations.
- Relational data management between users, organizations, donations, and requests.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack application framework |
| React | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS | UI styling |
| PostgreSQL | Relational database |
| Prisma ORM | Database management |
| Clerk | Authentication and user management |
| Node.js | Server-side runtime |
| Git & GitHub | Version control |

---

## 🏗️ System Architecture

The application follows a full-stack architecture.

```text
              FoodRescue AI
                    |
          Next.js Frontend
                    |
          Clerk Authentication
                    |
             API Routes
                    |
              Prisma ORM
                    |
             PostgreSQL
                    |
       +------------+------------+
       |            |            |
     Users     Organizations  Donations
                                  |
                             Food Requests
```

## 🔄 Application Workflow

### Donor Workflow

1. Donor registers and signs in.
2. Completes organization onboarding.
3. Adds surplus food donations.
4. Views registered donations.
5. Receives food requests from NGOs.
6. Approves or rejects requests.
7. Marks approved requests as completed.

### NGO Workflow

1. NGO registers and signs in.
2. Completes organization onboarding.
3. Views available food donations.
4. Selects a food donation.
5. Enters the required quantity.
6. Submits a food request.
7. Tracks request status.

---

## 📂 Project Structure

```text
FoodRescue/
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── donations/
│   │   │   ├── donor-requests/
│   │   │   ├── onboarding/
│   │   │   └── requests/
│   │   │
│   │   ├── donor/
│   │   ├── ngo/
│   │   ├── onboarding/
│   │   ├── sign-in/
│   │   ├── sign-up/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── lib/
│   │   └── prisma.ts
│   │
│   └── proxy.ts
│
├── prisma.config.ts
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- PostgreSQL
- Git
- A Clerk account

### 1. Clone the Repository

```bash
git clone https://github.com/BANDARU-SAICHARAN/FoodRescue.git
```

### 2. Navigate to the Project

```bash
cd FoodRescue
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

Add your own credentials:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/foodrescue"

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_publishable_key"

CLERK_SECRET_KEY="your_clerk_secret_key"
```

Never commit your `.env` file or expose secret keys publicly.

### 5. Configure the Database

Create a PostgreSQL database named:

```sql
CREATE DATABASE foodrescue;
```

Run Prisma migrations:

```bash
npx prisma migrate deploy
```

Generate Prisma Client:

```bash
npx prisma generate
```

### 6. Start the Development Server

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

---

## 🚀 Future Enhancements

The following features are planned for upcoming development:

- **Volunteer Management:** Allow volunteers to register, accept pickup assignments, and manage food deliveries.
- **AI-Based Food Waste Prediction:** Predict surplus food quantities using historical donation data.
- **Smart NGO Recommendations:** Recommend suitable NGOs based on donation location and availability.
- **Location-Based Matching:** Improve donor and NGO matching using geographical information.
- **Analytics Dashboard:** Display donation statistics, food redistribution trends, and impact metrics.
- **Automated Notifications:** Notify users about new requests, approvals, and pickup deadlines.
- **Deployment:** Deploy the application to a cloud hosting platform.

---

## 🌍 Expected Impact

FoodRescue AI aims to contribute to:

- Reducing edible food waste.
- Improving food accessibility.
- Supporting NGOs and community organizations.
- Encouraging responsible food management.
- Promoting environmental sustainability.

---

## 👨‍💻 Developer

**Sai Charan**

GitHub: [BANDARU-SAICHARAN](https://github.com/BANDARU-SAICHARAN)

Project Repository: [FoodRescue AI](https://github.com/BANDARU-SAICHARAN/FoodRescue)

---

## 📄 License

This project is developed for educational and practical application purposes. A license can be added when the project is prepared for public distribution.
