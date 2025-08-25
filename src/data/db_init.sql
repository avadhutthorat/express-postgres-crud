-- create table if not exists

create table if not exists users (
    id int generated always as identity primary key,
    name text not null,
    email text not null unique,
    created_at timestamp default current_timestamp,
    updated_at timestamp default current_timestamp
);

-- Create function to update timestamp of updated_at

create or replace function update_timestamp()
returns trigger as $$
BEGIN
    NEW.updated_at = NOW();
    return NEW;
END
$$ language plpgsql;

-- create trigger - added alternate for if not exists

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_trigger WHERE tgname = 'set_timestamp'
    ) THEN
        CREATE TRIGGER set_timestamp
        BEFORE UPDATE ON users
        FOR EACH ROW
        EXECUTE FUNCTION update_timestamp();
    END IF;
END;
$$;        