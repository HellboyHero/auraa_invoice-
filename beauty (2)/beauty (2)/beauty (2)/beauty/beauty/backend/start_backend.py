"""
Auto-start script for Django backend
"""
import os
import sys
import subprocess
import time

def run_command(command, description):
    """Run a command and handle errors"""
    print(f"\n{description}...")
    try:
        result = subprocess.run(command, shell=True, check=True, capture_output=True, text=True)
        print(f"{description} completed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"Error in {description}: {e}")
        print(f"Error output: {e.stderr}")
        return False

def main():
    print("Starting Auraa Salon Backend Setup...")
    
    # Check if virtual environment exists
    if not os.path.exists('venv'):
        print("Creating virtual environment...")
        if not run_command('python -m venv venv', 'Creating virtual environment'):
            return False
    
    # Activate virtual environment and install requirements
    if os.name == 'nt':  # Windows
        activate_cmd = 'venv\\Scripts\\activate'
        pip_cmd = 'venv\\Scripts\\pip'
        python_cmd = 'venv\\Scripts\\python'
    else:  # Unix/Linux/Mac
        activate_cmd = 'source venv/bin/activate'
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
    
    print("\nBackend setup completed successfully!")
    print("Starting Django development server...")
    print("Backend will be available at: http://localhost:8000")
    print("API endpoints available at: http://localhost:8000/api/")
    print("\nPress Ctrl+C to stop the server")
    
    # Start Django server
    try:
        subprocess.run(f'{python_cmd} manage.py runserver 0.0.0.0:8000', shell=True)
    except KeyboardInterrupt:
        print("\nBackend server stopped")

if __name__ == '__main__':
    main()
