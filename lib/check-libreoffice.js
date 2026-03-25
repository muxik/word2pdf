import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function checkLibreOffice() {
  try {
    await execAsync('soffice --version');
    return true;
  } catch {
    return false;
  }
}

export function getInstallInstructions() {
  const instructions = {
    windows: 'Download from https://www.libreoffice.org/download/download/ or use: choco install libreoffice',
    mac: 'brew install --cask libreoffice',
    linux: 'sudo apt install libreoffice (Debian/Ubuntu) or sudo yum install libreoffice (RHEL/CentOS)'
  };

  return instructions;
}
