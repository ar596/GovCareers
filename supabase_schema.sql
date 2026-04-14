-- ====================================================================
-- PublicServiceJob Database Schema for Supabase (PostgreSQL)
-- ====================================================================

-- Make sure the UUID extension is enabled (Supabase enables this by default)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USERS Table
-- Stores information for job seekers. Often tied to Supabase Auth's auth.users
CREATE TABLE public.users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. ADMINS Table
-- Stores information for recruiters, platform managers, or department admins
CREATE TABLE public.admins (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    department VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'JOB_POSTER', -- e.g., 'JOB_POSTER', 'SUPER_ADMIN'
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. JOBS Table
-- The job listings posted by the public service departments
CREATE TABLE public.jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admin_id UUID NOT NULL, -- Foreign key tying the job to the admin who posted it
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(255) NOT NULL,
    salary_range VARCHAR(100),
    employment_type VARCHAR(50) NOT NULL, -- e.g., 'FULL_TIME', 'PART_TIME', 'CONTRACT'
    status VARCHAR(50) DEFAULT 'OPEN',     -- e.g., 'OPEN', 'CLOSED'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Relationship: One Admin can have Many Jobs. If an admin is deleted, this cascades to their jobs.
    CONSTRAINT fk_job_admin FOREIGN KEY (admin_id) REFERENCES public.admins(id) ON DELETE CASCADE
);

-- 4. APPLICATIONS Table
-- Tracks which User applied to which Job.
CREATE TABLE public.applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_id UUID NOT NULL,
    user_id UUID NOT NULL,
    resume_url TEXT, -- Could be a link to a file in Supabase Storage
    status VARCHAR(50) DEFAULT 'PENDING',  -- e.g., 'PENDING', 'REVIEWED', 'ACCEPTED', 'REJECTED'
    applied_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Relationships
    CONSTRAINT fk_application_job FOREIGN KEY (job_id) REFERENCES public.jobs(id) ON DELETE CASCADE,
    CONSTRAINT fk_application_user FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE,
    
    -- Constraint: A user should only apply to a specific job once
    CONSTRAINT unique_user_job_application UNIQUE (user_id, job_id)
);

-- 5. NOTIFICATIONS Table
-- Centralized system for alerts (e.g. application updates for users, new application alerts for admins)
CREATE TABLE public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID,  -- Nullable, set if target is a User
    admin_id UUID, -- Nullable, set if target is an Admin
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Relationships
    CONSTRAINT fk_notification_user FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT fk_notification_admin FOREIGN KEY (admin_id) REFERENCES public.admins(id) ON DELETE CASCADE,
    
    -- Constraint: The notification must be directed to EITHER a user OR an admin, not both and not neither
    CONSTRAINT chk_recipient CHECK (
        (user_id IS NOT NULL AND admin_id IS NULL) OR 
        (user_id IS NULL AND admin_id IS NOT NULL)
    )
);
