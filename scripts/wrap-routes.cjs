const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, '../src/App.tsx');
let content = fs.readFileSync(appPath, 'utf-8');

// Regex to find <Route path="..." element={<Component />} />
const routeRegex = /<Route\s+path="([^"]+)"\s+element=\{<([^>]+)>\}\s*\/>/g;

content = content.replace(routeRegex, (match, routePath, component) => {
  // Extract props if any, but in our case they are mostly empty <Component />
  return `<Route path="${routePath}" element={<RouteWrapper path="${routePath}"><${component}></RouteWrapper>} />`;
});

fs.writeFileSync(appPath, content, 'utf-8');
console.log('Routes wrapped successfully!');