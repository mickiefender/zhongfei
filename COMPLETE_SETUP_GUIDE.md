# Zhongfei E-Commerce - Complete Setup Guide

## Prerequisites

Before starting, ensure you have installed:
- **Node.js** (v18 or higher) - Download from https://nodejs.org/
- **Java 17 or higher** - Download from https://www.oracle.com/java/technologies/downloads/
- **Maven** (comes with Spring Boot) - Verify with `mvn -v`
- **PostgreSQL** or **Supabase** account
- **Git** (optional, for version control)

Verify installations:
\`\`\`bash
node --version
npm --version
java -version
mvn -version
\`\`\`

---

## Part 1: Frontend Setup (Next.js)

### Step 1: Navigate to Frontend Directory

\`\`\`bash
cd path/to/zhongfei-frontend
\`\`\`

Or if you're in the root directory:
\`\`\`bash
# Frontend is in the root of this project
\`\`\`

### Step 2: Install All Dependencies

\`\`\`bash
npm install
\`\`\`

This command will:
- Read `package.json`
- Download all required packages
- Create `node_modules` folder
- Generate `package-lock.json` (locks dependency versions)

**Expected output:**
\`\`\`
added XXX packages in X.XXs
\`\`\`

### Step 3: Verify Installation

\`\`\`bash
npm list
\`\`\`

This shows all installed packages and their versions.

### Step 4: Create Environment Variables File

Create a `.env.local` file in the root directory:

\`\`\`bash
# Windows (PowerShell)
New-Item -Path ".env.local" -ItemType File

# Mac/Linux
touch .env.local
\`\`\`

Add these variables to `.env.local`:
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key_here
\`\`\`

### Step 5: Run Frontend Development Server

\`\`\`bash
npm run dev
\`\`\`

**Expected output:**
\`\`\`
> zhongfei@1.0.0 dev
> next dev

  ▲ Next.js 15.x.x
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.5s
\`\`\`

Visit: `http://localhost:3000`

### Step 6: Build Frontend for Production

\`\`\`bash
npm run build
\`\`\`

This creates an optimized production build in the `.next` folder.

### Step 7: Start Production Build

\`\`\`bash
npm run start
\`\`\`

---

## Part 2: Backend Setup (Spring Boot)

### Step 1: Navigate to Backend Directory

If you have a separate backend folder:
\`\`\`bash
cd path/to/zhongfei-backend
\`\`\`

Or if backend is in `src/main/java`:
\`\`\`bash
# You're already in the right place
\`\`\`

### Step 2: Verify Maven Installation

\`\`\`bash
mvn -v
\`\`\`

Should show:
\`\`\`
Apache Maven 3.x.x
\`\`\`

### Step 3: Download All Dependencies

\`\`\`bash
mvn clean install
\`\`\`

This command will:
- Clean previous builds
- Download all Maven dependencies from `pom.xml`
- Compile the code
- Run tests
- Create JAR file in `target` folder

**Expected output:**
\`\`\`
[INFO] BUILD SUCCESS
[INFO] Total time: X.XXs
\`\`\`

### Step 4: Alternative - Just Download Dependencies (Without Building)

\`\`\`bash
mvn dependency:resolve
\`\`\`

### Step 5: Create Application Configuration

Create `src/main/resources/application.properties`:

```properties
# Server Configuration
server.port=8080
server.servlet.context-path=/api

# Database Configuration - For Supabase
spring.datasource.url=jdbc:postgresql://db.xxxxx.supabase.co:5432/postgres
spring.datasource.username=postgres
spring.datasource.password=your_supabase_password
spring.datasource.driver-class-name=org.postgresql.Driver

# Database Configuration - For Local PostgreSQL
# spring.datasource.url=jdbc:postgresql://localhost:5432/zhongfei_db
# spring.datasource.username=postgres
# spring.datasource.password=your_password

# JPA/Hibernate Configuration
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=true

# JWT Configuration
jwt.secret=your_jwt_secret_key_here_min_32_characters
jwt.expiration=86400000

# Stripe Configuration
stripe.api.key=sk_test_your_stripe_secret_key
stripe.publishable.key=pk_test_your_stripe_publishable_key

# CORS Configuration
cors.allowed-origins=http://localhost:3000,http://localhost:3001
cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
cors.allowed-headers=*
cors.allow-credentials=true
