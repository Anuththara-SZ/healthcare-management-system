-- Migration 001: initial schema. The full definition lives in ../schema.sql.
-- Later changes go in numbered files (002_..., 003_...) and are applied in order:
--   mysql -u <user> -p healthcare_db < migrations/002_example.sql
SOURCE ../schema.sql;
