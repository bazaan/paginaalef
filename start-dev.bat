@echo off
echo Iniciando servidor con configuracion de Supabase...
set "VITE_SUPABASE_URL=https://qzmgizrvdukyxvpgclvd.supabase.co"
set "VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF6bWdpenJ2ZHVreXh2cGdjbHZkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDAzNjA0OTgsImV4cCI6MjA1NTkzNjQ5OH0.__ZlLHzAG0n07aD6juPLJQuGOBxVe4OXIqiutVOsTb4"
npm run dev -- --host 