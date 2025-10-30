"""
Auto-start script for React frontend
"""
import os
import sys
import subprocess
import time

def run_command(command, description):
    """Run a command and handle errors"""
    print(f"\n🔄 {description}...")
    try:
        result = subprocess.run(command, shell=True, check=True, capture_output=True, text=True)
        print(f"✅ {description} completed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Error in {description}: {e}")
        print(f"Error output: {e.stderr}")
        return False

def main():
    print("Starting Auraa Salon Frontend Setup...")
    
    # Check if node_modules exists
    if not os.path.exists('node_modules'):
        print("Installing Node.js dependencies...")
        if not run_command('npm install', 'Installing dependencies'):
            return False
    
    print("\nFrontend setup completed successfully!")
    print("Starting React development server...")
    print("Frontend will be available at: http://localhost:3000")
    print("\nPress Ctrl+C to stop the server")
    
    # Start React server
    try:
        subprocess.run('npm run dev', shell=True)
    except KeyboardInterrupt:
        print("\nFrontend server stopped")

if __name__ == '__main__':
    main()
