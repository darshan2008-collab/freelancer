-- DevSphere Studio Full-Stack Relational Database Schema
-- Compatible with PostgreSQL / MySQL / SQLite

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  role VARCHAR(24) NOT NULL DEFAULT 'client', -- 'client' | 'admin' | 'freelancer'
  is_super_admin BOOLEAN NOT NULL DEFAULT FALSE,
  team_member_id VARCHAR(64),
  company VARCHAR(160),
  avatar TEXT,
  title VARCHAR(160),
  bio TEXT,
  location VARCHAR(120) DEFAULT 'India',
  verified BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS team_members (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  role VARCHAR(160) NOT NULL,
  username VARCHAR(80) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  avatar TEXT,
  github_url TEXT,
  linkedin_url TEXT,
  portfolio_url TEXT,
  email VARCHAR(160),
  phone VARCHAR(40),
  bio TEXT,
  skills_json TEXT,
  assigned_projects_count INT DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS service_categories (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(140) NOT NULL,
  slug VARCHAR(140) UNIQUE NOT NULL,
  description TEXT NOT NULL,
  icon VARCHAR(60) DEFAULT 'Globe',
  gradient VARCHAR(120) DEFAULT 'from-[#5665F5] to-[#7C66F5]',
  project_count INT DEFAULT 0,
  freelancer_count INT DEFAULT 7
);

CREATE TABLE IF NOT EXISTS projects (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(120) NOT NULL,
  required_skills_json TEXT,
  budget_type VARCHAR(20) DEFAULT 'fixed',
  min_budget_inr NUMERIC(12, 2) NOT NULL,
  max_budget_inr NUMERIC(12, 2) NOT NULL,
  deadline DATE,
  experience_level VARCHAR(32) DEFAULT 'Expert',
  client_id VARCHAR(64) NOT NULL,
  client_name VARCHAR(120) NOT NULL,
  client_company VARCHAR(160),
  status VARCHAR(32) DEFAULT 'Pending', -- 'Pending' | 'In Progress' | 'Under Review' | 'Completed' | 'Cancelled'
  assigned_team_member_id VARCHAR(64),
  assigned_team_member_name VARCHAR(120),
  progress_percent INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS team_tasks (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  assigned_to_id VARCHAR(64) NOT NULL,
  assigned_to_name VARCHAR(120) NOT NULL,
  project_id VARCHAR(64),
  project_title VARCHAR(200),
  priority VARCHAR(20) DEFAULT 'High', -- 'Low' | 'Medium' | 'High' | 'Urgent'
  status VARCHAR(32) DEFAULT 'Pending', -- 'Pending' | 'In Progress' | 'Under Review' | 'Completed'
  due_date DATE,
  assigned_by VARCHAR(120) DEFAULT 'Master Super Admin',
  deliverable_url TEXT,
  member_notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS site_content (
  id INT PRIMARY KEY DEFAULT 1,
  studio_name VARCHAR(120) DEFAULT 'DevSphere',
  studio_tagline VARCHAR(180) DEFAULT 'Tech & Creative Studio',
  banner_announcement VARCHAR(200),
  hero_headline VARCHAR(200),
  hero_highlight VARCHAR(200),
  hero_subtext TEXT,
  total_specialists VARCHAR(80),
  completed_projects_label VARCHAR(80),
  active_clients_label VARCHAR(80),
  tech_categories_label VARCHAR(80),
  contact_email VARCHAR(160),
  contact_phone VARCHAR(40),
  platform_fee_percent INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS reviews (
  id VARCHAR(64) PRIMARY KEY,
  project_id VARCHAR(64),
  project_title VARCHAR(200),
  author_id VARCHAR(64),
  author_name VARCHAR(120) NOT NULL,
  author_role VARCHAR(24) DEFAULT 'client',
  target_id VARCHAR(64),
  target_name VARCHAR(120),
  rating INT NOT NULL DEFAULT 5,
  comment TEXT NOT NULL,
  created_at VARCHAR(40)
);

CREATE TABLE IF NOT EXISTS live_sessions (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  role VARCHAR(24) NOT NULL,
  location VARCHAR(120),
  ip VARCHAR(64),
  current_page VARCHAR(160),
  device VARCHAR(120),
  connected_at VARCHAR(40),
  status VARCHAR(20) DEFAULT 'active'
);
