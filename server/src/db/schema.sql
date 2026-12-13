CREATE EXTENSION IF NOT EXISTS btree_gist;
CREATE TABLE IF NOT EXISTS users (
 id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 full_name TEXT NOT NULL CHECK(length(trim(full_name)) BETWEEN 2 AND 120),
 email TEXT NOT NULL UNIQUE CHECK(email=lower(email)),
 password_hash TEXT NOT NULL,
 role TEXT NOT NULL DEFAULT 'Student' CHECK(role IN ('Student','Instructor','Staff')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(),updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS auth_sessions (
 id UUID PRIMARY KEY, user_id BIGINT NOT NULL REFERENCES users(id), expires_at TIMESTAMPTZ NOT NULL,
 revoked_at TIMESTAMPTZ,created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS resource_types (
 id SMALLINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,name TEXT NOT NULL UNIQUE
);
INSERT INTO resource_types(name) VALUES ('Study Room'),('Lecture Hall'),('Laboratory Equipment'),('Event Space') ON CONFLICT DO NOTHING;
CREATE TABLE IF NOT EXISTS resources (
 id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,name TEXT NOT NULL,resource_type_id SMALLINT NOT NULL REFERENCES resource_types(id),
 description TEXT NOT NULL DEFAULT '',location TEXT NOT NULL,capacity INT NOT NULL CHECK(capacity>0),image_url TEXT,
 status TEXT NOT NULL DEFAULT 'Active' CHECK(status IN ('Active','Unavailable')),
 opens_at TIME NOT NULL DEFAULT '08:00',closes_at TIME NOT NULL DEFAULT '18:00',
 max_duration_minutes INT NOT NULL DEFAULT 180 CHECK(max_duration_minutes BETWEEN 30 AND 1440),
 booking_window_days INT NOT NULL DEFAULT 30 CHECK(booking_window_days BETWEEN 1 AND 365),
 requires_approval BOOLEAN NOT NULL DEFAULT false,
 allowed_roles TEXT[] NOT NULL DEFAULT ARRAY['Student','Instructor'],
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(),updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 CHECK(opens_at<closes_at),CHECK(cardinality(allowed_roles)>0)
);
CREATE INDEX IF NOT EXISTS resources_search_idx ON resources(resource_type_id,status,capacity);
CREATE TABLE IF NOT EXISTS reservations (
 id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,reference TEXT NOT NULL UNIQUE,
 resource_id BIGINT NOT NULL REFERENCES resources(id),user_id BIGINT NOT NULL REFERENCES users(id),
 creator_id BIGINT NOT NULL REFERENCES users(id),starts_at TIMESTAMPTZ NOT NULL,ends_at TIMESTAMPTZ NOT NULL,
 purpose TEXT NOT NULL CHECK(length(trim(purpose)) BETWEEN 3 AND 500),notes TEXT NOT NULL DEFAULT '',
 status TEXT NOT NULL CHECK(status IN ('Pending','Confirmed','Cancelled','Rejected','Completed')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(),updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 CHECK(ends_at>starts_at)
);
CREATE INDEX IF NOT EXISTS reservations_user_idx ON reservations(user_id,starts_at DESC);
CREATE INDEX IF NOT EXISTS reservations_resource_idx ON reservations(resource_id,starts_at);
CREATE TABLE IF NOT EXISTS maintenance_blocks (
 id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,resource_id BIGINT NOT NULL REFERENCES resources(id),
 starts_at TIMESTAMPTZ NOT NULL,ends_at TIMESTAMPTZ NOT NULL,reason TEXT NOT NULL,
 created_by BIGINT NOT NULL REFERENCES users(id),created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 CHECK(ends_at>starts_at)
);
CREATE TABLE IF NOT EXISTS schedule_occupancy (
 id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,resource_id BIGINT NOT NULL REFERENCES resources(id),
 reservation_id BIGINT UNIQUE REFERENCES reservations(id) ON DELETE CASCADE,
 block_id BIGINT UNIQUE REFERENCES maintenance_blocks(id) ON DELETE CASCADE,
 starts_at TIMESTAMPTZ NOT NULL,ends_at TIMESTAMPTZ NOT NULL,
 CHECK(ends_at>starts_at),CHECK((reservation_id IS NULL) <> (block_id IS NULL)),
 EXCLUDE USING gist (resource_id WITH =,tstzrange(starts_at,ends_at,'[)') WITH &&)
);
CREATE INDEX IF NOT EXISTS occupancy_resource_idx ON schedule_occupancy(resource_id,starts_at);
CREATE TABLE IF NOT EXISTS reservation_status_history (
 id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,reservation_id BIGINT NOT NULL REFERENCES reservations(id),
 previous_status TEXT,new_status TEXT NOT NULL,changed_by BIGINT REFERENCES users(id),changed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
