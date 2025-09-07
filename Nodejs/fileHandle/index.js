import { readFile, writeFile, appendFile, mkdir } from "fs/promises";

// Read File Content
const read_file = async (filename) => {
  const data = await readFile(filename, "utf-8");
  console.log(data);
};
// read_file('sample.txt')

// Create File
const Create_file = async (filename, content) => {
  await writeFile(filename, content);
  console.log("File was created");
};

// Create_file('ai.js','this is a string file')
// Create_file('ai.jsx','this is a string file')

// Append Content
const append_file = async (filename, content) => {
  await appendFile(filename, content);
  console.log("Content is Added");
};
// append_file('ai.jsx', '  this is a extra content')

// Create Folder directory
const Create_folder = async (dir) => {
  await mkdir(dir,{recursive: true});
};
// Create_folder('components')
// Create_folder('Public')
// Create_folder('src/components')
Create_folder('src/Public')