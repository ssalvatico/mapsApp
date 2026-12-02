const { mkdirSync, writeFileSync } = require('fs');
require('dotenv').config()

const targetDirPath = './src/environments';
const targetFilePath = `${targetDirPath}/environment.ts`;

const envFileContent = `
export const env = {
    MAPBOX_TOKEN: "${process.env["MAPBOX_TOKEN"] }"
};
`;

mkdirSync( targetDirPath, { recursive:true } );

writeFileSync( targetFilePath, envFileContent );