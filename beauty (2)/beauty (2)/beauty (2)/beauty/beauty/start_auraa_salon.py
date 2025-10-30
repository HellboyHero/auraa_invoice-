"""
Auraa Salon Invoice Generator - Auto Startup Script
This script automatically starts both backend and frontend servers
"""
import os
import sys
import subprocess
import threading
import time
import webbrowser
from pathlib import Path

def run_command(command, description, cwd=None):
    """Run a command and handle errors"""
    print(f"\n🔄 {description}...")
    try:
        result = subprocess.run(command, shell=True, check=True, capture_output=True, text=True, cwd=cwd)
        print(f"✅ {description} completed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Error in {description}: {e}")
        print(f"Error output: {e.stderr}")
        return False

def start_backend():
    """Start Django backend server"""
    backend_dir = Path(__file__).parent / "backend"
    os.chdir(backend_dir)
    
    print("Starting Auraa Salon Backend...")
    
    # Check if virtual environment exists
    if not os.path.exists('venv'):
        print("Creating virtual environment...")
        if not run_command('python -m venv venv', 'Creating virtual environment'):
            return False
    
    # Activate virtual environment and install requirements
    if os.name == 'nt':  # Windows
        pip_cmd = 'venv\\Scripts\\pip'
        python_cmd = 'venv\\Scripts\\python'
    else:  # Unix/Linux/Mac
        pip_cmd = 'venv/bin/pip'
        python_cmd = 'venv/bin/python'
    
    # Install requirements
    if not run_command(f'{pip_cmd} install -r requirements.txt', 'Installing Python dependencies'):
        return False
    
    # Run migrations
    if not run_command(f'{python_cmd} manage.py makemigrations', 'Creating migrations'):
        return False
    
    if not run_command(f'{python_cmd} manage.py migrate', 'Running migrations'):
        return False
    
    # Seed database
    if not run_command(f'{python_cmd} seed_data.py', 'Seeding database with sample services'):
        return False
    
    print("Starting Django development server...")
    print("Backend available at: http://localhost:8000")
    
    # Start Django server
    try:
        subprocess.run(f'{python_cmd} manage.py runserver 0.0.0.0:8000', shell=True)
    except KeyboardInterrupt:
        print("\nBackend server stopped")

def start_frontend():
    """Start React frontend server"""
    frontend_dir = Path(__file__).parent / "frontend"
    os.chdir(frontend_dir)
    
    print("Starting Auraa Salon Frontend...")
    
    # Check if node_modules exists
    if not os.path.exists('node_modules'):
        print("Installing Node.js dependencies...")
        if not run_command('npm install', 'Installing dependencies'):
            return False
    
    print("Starting React development server...")
    print("Frontend available at: http://localhost:3000")
    
    # Start React server
    try:
        subprocess.run('npm run dev', shell=True)
    except KeyboardInterrupt:
        print("\nFrontend server stopped")

def main():
    print("=" * 60)
    print("AURAA SALON INVOICE GENERATOR")
    print("=" * 60)
    print("Starting full-stack application...")
    print("Features:")
    print("   • Professional invoice generation with GST")
    print("   • PDF export with Auraa Salon branding")
    print("   • Daily & monthly invoice management")
    print("   • Service management (CRUD)")
    print("   • Beautiful responsive UI")
    print("=" * 60)
    
    # Start backend in a separate thread
    backend_thread = threading.Thread(target=start_backend, daemon=True)
    backend_thread.start()
    
    # Wait a bit for backend to start
    print("\nWaiting for backend to initialize...")
    time.sleep(5)
    
    # Start frontend
    try:
        start_frontend()
    except KeyboardInterrupt:
        print("\nApplication stopped")
        print("Thank you for using Auraa Salon Invoice Generator!")

if __name__ == '__main__':
    main()
