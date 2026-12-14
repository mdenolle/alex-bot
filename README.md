# Botworks
Install Node.js 22 or newer. Run npm start in the extracted folder and visit http://localhost:3000 on the company computer. The bundled app is included. After editing app.js run npm ci and npm run build.
Approved submissions go to inbox/ on this computer. Each folder contains a preview, request and binary STL in millimeters. Set COMPANY_WEBHOOK to optionally forward the same data as JSON with base64 STL. Local files remain if forwarding fails.
Use on a trusted network only. Before public use add authentication, rate limits, HTTPS and a retention policy for contact details. The standalone HTML only downloads files.
Inspect and repair meshes in a slicer before printing. These are decorative concept models with overlapping parts. No electronics, automatic printing or shipping are included.

## American English
The browser bundle includes dictionary-en (US Hunspell) and nspell. See dictionary-license.txt for the dictionary license. Spelling and direct commands work offline in Botworks.html. For the optional server-side “Try another interpretation” button, run npm ci, then download the Qwen2.5 1.5B Instruct Q4_K_M model (Apache 2.0, about 1.1 GB) into models/qwen.gguf. The model is installed in this preview and excluded from the source archive.

    mkdir -p models
    curl -fL https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/main/qwen2.5-1.5b-instruct-q4_k_m.gguf -o models/qwen.gguf

SHA-256 6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e

## Animal library

Choose Animals to search 7,575 English names and aliases, or use English (US) and type an animal in a description. Related animals share approximate procedural robot designs. This catalog includes synonyms and scientific names and is not an exhaustive list of species. Words with multiple meanings are best selected in the picker.

The bundled animals.json is derived from Princeton WordNet 3.0, with additional aliases and overrides. See wordnet-license.txt. To reproduce it, download https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/corpora/wordnet.zip and extract it. Run python3 catalog.py wordnet/data.noun followed by npm run build. Run npm test for a numeric geometry check on all entries.

## Shape builder
Open Shapes to browse or draw. Flat outlines are extruded to give them depth. The numeric families support 3 to 100 sides or points. Draw one non-crossing outline with up to 256 points. The editor closes the outline automatically. For humanoids and the built-in cat, dog, rabbit and dragon, select “Use as the current robot’s body” to keep other parts while replacing the torso. Inspect exported meshes before printing, especially where parts meet a custom outline.
