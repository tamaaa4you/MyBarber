/**
 * Kill Port Script
 * Automatically kills any process using port 3001 before starting the server
 */

const { exec } = require('child_process');
const port = process.env.PORT || 3001;

console.log(`🔍 Checking if port ${port} is in use...`);

// Windows command to find process using the port
const findCommand = `netstat -ano | findstr :${port}`;

exec(findCommand, (err, stdout, stderr) => {
  if (!stdout) {
    console.log(`✅ Port ${port} is free`);
    return;
  }

  // Extract PIDs from netstat output
  const lines = stdout.split('\n');
  const pids = new Set();
  
  lines.forEach(line => {
    // Match LISTENING processes only
    const match = line.match(/LISTENING\s+(\d+)/);
    if (match && match[1] !== '0') {
      pids.add(match[1]);
    }
  });

  if (pids.size === 0) {
    console.log(`✅ Port ${port} is free (no LISTENING processes)`);
    return;
  }

  console.log(`⚠️  Found ${pids.size} process(es) using port ${port}`);
  
  // Kill each process
  let killed = 0;
  pids.forEach(pid => {
    console.log(`   Killing PID ${pid}...`);
    exec(`taskkill /PID ${pid} /F`, (killErr, killStdout) => {
      if (!killErr) {
        killed++;
        console.log(`   ✅ Killed PID ${pid}`);
        
        if (killed === pids.size) {
          console.log(`✅ Port ${port} is now free`);
        }
      } else {
        console.log(`   ❌ Failed to kill PID ${pid}: ${killErr.message}`);
      }
    });
  });
});
