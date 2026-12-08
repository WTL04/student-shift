-- schema file to create empty sql schema and reference current schema --

-- schema.v1 (PostgreSQL)
-- Trimmed to frontend auth scope so far: sign up + log in.
-- Keeps users + student_users (+ vehicle_type).
-- Removed for now: booking_status, student_experiences, services,
-- student_services, bookings, reviews.

BEGIN;

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------

CREATE TYPE vehicle_type AS ENUM ('sedan', 'van', 'truck', 'suv');

-- ---------------------------------------------------------------------------
-- User
-- ---------------------------------------------------------------------------

CREATE TABLE users (
    user_id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    first_name     VARCHAR(100) NOT NULL,
    last_name      VARCHAR(100) NOT NULL,
    email          VARCHAR(255) NOT NULL,
    password_hash  TEXT         NOT NULL,          -- NOTE: type missing in diagram
    date_of_birth  DATE         NOT NULL,          -- NOTE: type missing in diagram
    phone          VARCHAR(20)  NOT NULL,
    created_at     TIMESTAMPTZ  NOT NULL DEFAULT now()  -- NOTE: type missing in diagram
);

-- UK on email, case-insensitive so "A@x.edu" and "a@x.edu" collide
CREATE UNIQUE INDEX users_email_uk ON users (lower(email));

-- ---------------------------------------------------------------------------
-- StudentUser (1:0..1 extension of users)
-- ---------------------------------------------------------------------------

CREATE TABLE student_users (
    user_id         BIGINT PRIMARY KEY
                    REFERENCES users (user_id) ON DELETE CASCADE,
    major           VARCHAR(100),
    grad_year       SMALLINT CHECK (grad_year BETWEEN 2000 AND 2100),  -- NOTE: diagram says date
    bio             VARCHAR(1000),
    vehicles        vehicle_type,                  -- NOTE: single value, see analysis
    tools           VARCHAR(500),
    tasker_since    DATE
    -- NOTE: completed_jobs dropped; derive via COUNT of bookings with status 'completed'
);

COMMIT;
