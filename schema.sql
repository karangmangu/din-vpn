CREATE TABLE IF NOT EXISTS users (
  id serial PRIMARY KEY, email text UNIQUE NOT NULL, name text NOT NULL,
  password_hash text NOT NULL, role text NOT NULL DEFAULT 'member',
  balance integer NOT NULL DEFAULT 0, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS servers (
  id serial PRIMARY KEY, name text NOT NULL, domain text NOT NULL,
  api_url text NOT NULL, auth_key text NOT NULL DEFAULT '',
  price_member integer NOT NULL DEFAULT 0, price_reseller integer NOT NULL DEFAULT 0,
  quota integer NOT NULL DEFAULT 0, ip_limit integer NOT NULL DEFAULT 0,
  max_accounts integer NOT NULL DEFAULT 0, active boolean NOT NULL DEFAULT true);
CREATE TABLE IF NOT EXISTS accounts (
  id serial PRIMARY KEY, user_id integer NOT NULL REFERENCES users(id),
  server_id integer NOT NULL REFERENCES servers(id), type text NOT NULL,
  username text NOT NULL, password text, config text, is_trial boolean DEFAULT false,
  expires_at timestamptz NOT NULL, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS transactions (
  id serial PRIMARY KEY, user_id integer NOT NULL REFERENCES users(id),
  amount integer NOT NULL, method text NOT NULL, status text NOT NULL DEFAULT 'pending',
  note text, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS settings (key text PRIMARY KEY, value text NOT NULL);
CREATE TABLE IF NOT EXISTS audit_log (
  id serial PRIMARY KEY, user_id integer, action text NOT NULL, detail text, created_at timestamptz DEFAULT now());
