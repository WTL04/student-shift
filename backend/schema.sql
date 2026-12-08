-- schema file to create empty sql schema and reference current schema -- 

-- schema.v1 (PostgreSQL)
-- Generated from the ERD. Deviations from the diagram are marked with "NOTE".

BEGIN;

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------

CREATE TYPE vehicle_type AS ENUM ('sedan', 'van', 'truck', 'suv');

CREATE TYPE booking_status AS ENUM (
    'pending', 'accepted', 'declined', 'cancelled', 'completed'
);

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

-- ---------------------------------------------------------------------------
-- StudentExperiences (many per student)
-- ---------------------------------------------------------------------------

CREATE TABLE student_experiences (
    id               BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    student_user_id  BIGINT NOT NULL
                     REFERENCES student_users (user_id) ON DELETE CASCADE,
    description      VARCHAR(1000) NOT NULL
);

CREATE INDEX student_experiences_student_idx ON student_experiences (student_user_id);

-- ---------------------------------------------------------------------------
-- Services (catalog)
-- ---------------------------------------------------------------------------

CREATE TABLE services (
    id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name       VARCHAR(100) NOT NULL UNIQUE,
    is_preset  BOOLEAN      NOT NULL DEFAULT FALSE
);

-- ---------------------------------------------------------------------------
-- StudentServices (student offers a service)
-- ---------------------------------------------------------------------------

CREATE TABLE student_services (
    id                  BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    student_user_id     BIGINT NOT NULL
                        REFERENCES student_users (user_id) ON DELETE CASCADE,
    service_id          BIGINT NOT NULL
                        REFERENCES services (id) ON DELETE RESTRICT,
    hourly_rate         NUMERIC(8, 2) NOT NULL CHECK (hourly_rate >= 0),  -- NOTE: diagram says float
    is_price_flexible   BOOLEAN NOT NULL DEFAULT FALSE,
    has_equipment       BOOLEAN NOT NULL DEFAULT FALSE,
    availability_notes  VARCHAR(500),
    UNIQUE (student_user_id, service_id),          -- NOTE: added, not in diagram
    UNIQUE (id, student_user_id)                   -- NOTE: target for bookings composite FK
);

CREATE INDEX student_services_service_idx ON student_services (service_id);

-- ---------------------------------------------------------------------------
-- Bookings (a user hires a student for a student service)
-- ---------------------------------------------------------------------------

CREATE TABLE bookings (
    id                  BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    hirer_user_id       BIGINT NOT NULL
                        REFERENCES users (user_id) ON DELETE RESTRICT,
    student_user_id     BIGINT NOT NULL,
    student_service_id  BIGINT NOT NULL,
    status              booking_status NOT NULL DEFAULT 'pending',
    -- Snapshot of the rate at booking time. student_services.hourly_rate can
    -- change later and must not rewrite the price of past bookings.
    agreed_hourly_rate  NUMERIC(8, 2) NOT NULL CHECK (agreed_hourly_rate >= 0),
    scheduled_start     TIMESTAMPTZ NOT NULL,
    scheduled_end       TIMESTAMPTZ,
    notes               VARCHAR(1000),
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    completed_at        TIMESTAMPTZ,
    -- Composite FK forces student_user_id to be the actual owner of the service
    FOREIGN KEY (student_service_id, student_user_id)
        REFERENCES student_services (id, student_user_id) ON DELETE RESTRICT,
    CHECK (hirer_user_id <> student_user_id),      -- no hiring yourself
    CHECK (scheduled_end IS NULL OR scheduled_end > scheduled_start),
    CHECK ((status = 'completed') = (completed_at IS NOT NULL))
);

CREATE INDEX bookings_hirer_idx   ON bookings (hirer_user_id);
CREATE INDEX bookings_student_idx ON bookings (student_user_id, status);
CREATE INDEX bookings_service_idx ON bookings (student_service_id);

-- ---------------------------------------------------------------------------
-- Reviews (one per booking, written by the hirer)
-- NOTE: student_user_id, reviewer_id and student_service_id from the diagram
-- are dropped. All three are derivable from the booking.
-- ---------------------------------------------------------------------------

CREATE TABLE reviews (
    id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    booking_id  BIGINT NOT NULL UNIQUE
                REFERENCES bookings (id) ON DELETE CASCADE,
    rating      INT NOT NULL CHECK (rating BETWEEN 1 AND 5),  -- NOTE: 1-5 assumed
    comment     VARCHAR(2000),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMIT;
