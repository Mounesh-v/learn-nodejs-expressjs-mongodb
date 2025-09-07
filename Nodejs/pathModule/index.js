import path from 'path'

// Join two or more files
const full_path = path.join('/path','index.py','index.java')
console.log("Full path is =>",full_path);

// Absolute Path
const absloute_path = path.resolve()
console.log("Current Path =>", absloute_path);

// Checking Extension 
const extension = path.extname('app.pdf')
console.log("Extension of the file =>",extension);
 