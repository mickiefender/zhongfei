# Zhongfei Backend Setup Guide for IntelliJ

## Overview
This guide will help you set up and run the Spring Boot backend for Zhongfei in IntelliJ IDEA.

## Prerequisites
- Java 17 or higher installed
- IntelliJ IDEA (Community or Ultimate Edition)
- Maven 3.6+
- PostgreSQL database (or Supabase PostgreSQL)
- Git (optional)

## Step 1: Extract Backend Code

The backend code is located in the `src/main/java/com/zhongfei/` directory. You have two options:

### Option A: Use as Monorepo (Recommended for Development)
Keep the backend code in the same project with the frontend. This is already set up.

### Option B: Create Separate Backend Project
1. Create a new folder: `zhongfei-backend`
2. Copy the following files/folders:
   - `pom.xml`
   - `src/main/java/com/zhongfei/`
   - `src/main/resources/`
   - Create `.gitignore` file

## Step 2: Open in IntelliJ

### If using Option A (Monorepo):
1. Open IntelliJ IDEA
2. Click `File` → `Open`
3. Select the project root directory
4. IntelliJ will automatically detect the Maven project

### If using Option B (Separate Backend):
1. Open IntelliJ IDEA
2. Click `File` → `Open`
3. Select the `zhongfei-backend` folder
4. Click `Open as Project`
5. IntelliJ will prompt to configure the project as Maven - click `Yes`

## Step 3: Configure Maven

1. Go to `File` → `Settings` (or `IntelliJ IDEA` → `Preferences` on Mac)
2. Navigate to `Build, Execution, Deployment` → `Build Tools` → `Maven`
3. Set Maven home directory (usually auto-detected)
4. Click `OK`

## Step 4: Load Maven Dependencies

1. In the Project view, right-click on `pom.xml`
2. Select `Maven` → `Reload Project`
3. Wait for Maven to download all dependencies (this may take a few minutes)
4. You should see a green checkmark when complete

## Step 5: Configure Database

### For Supabase:
1. Go to your Supabase project dashboard
2. Copy your database connection string
3. Update `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://[host]:[port]/[database]
spring.datasource.username=[username]
spring.datasource.password=[password]
