export function getStatusBadge(status) {
  const span = document.createElement('span');
  span.className = `badge badge-${status}`;
  
  switch (status) {
    case 'detected':
      span.textContent = 'Detected';
      break;
    case 'possibly-installed':
      span.textContent = 'Possibly Installed';
      break;
    case 'disabled':
      span.textContent = 'Disabled';
      break;
    case 'present-but-hidden':
      span.textContent = 'Present but hidden';
      span.style.backgroundColor = '#856404';
      span.style.color = '#fff';
      break;
    case 'not-detected':
    default:
      span.textContent = 'Not Detected';
      break;
  }
  
  return span;
}
