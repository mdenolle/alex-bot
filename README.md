# Botworks

Alex's robot studio. Describe a robot, animal or shape in plain words, watch it appear in 3D, make it walk or dance, and download it as an STL file for 3D printing.

**Use it:** https://mdenolle.github.io/alex-bot/ (works on a computer, iPad or phone; on a phone or iPad use "Add to Home Screen" to keep it like an app). Designs are saved in the browser on that device.

Botworks.html is the same app in one file. It also works offline when opened from disk.

## Build

Install Node.js 22 or newer, then run npm ci --ignore-scripts and npm run build (drop --ignore-scripts only if you want the local AI interpreter). The build writes public/app.js (the site GitHub Pages serves) and Botworks.html. Pushing to main deploys the site.

Downloaded STL files are in millimeters. They are decorative concept models with overlapping parts, so inspect and repair them in a slicer before printing.

## American English
The browser bundle includes dictionary-en (US Hunspell) and nspell. See dictionary-license.txt for the dictionary license. Spelling and direct commands work offline in Botworks.html. The optional “Try another interpretation” button needs the local server: run npm start and open http://localhost:3000. The button only appears when the server finds the model. To install it, download the Qwen2.5 1.5B Instruct Q4_K_M model (Apache 2.0, about 1.1 GB) into models/qwen.gguf.

    mkdir -p models
    curl -fL https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/main/qwen2.5-1.5b-instruct-q4_k_m.gguf -o models/qwen.gguf

SHA-256 6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e

## Animal library

Choose Animals to search 7,575 English names and aliases, or use English (US) and type an animal in a description. Related animals share approximate procedural robot designs. This catalog includes synonyms and scientific names and is not an exhaustive list of species. Words with multiple meanings are best selected in the picker.

The bundled animals.json is derived from Princeton WordNet 3.0, with additional aliases and overrides. See wordnet-license.txt. To reproduce it, download https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/corpora/wordnet.zip and extract it. Run python3 catalog.py wordnet/data.noun followed by npm run build. Run npm test for a numeric geometry check on all entries.

## Shape builder
Open Shapes to browse or draw. Flat outlines are extruded to give them depth. The numeric families support 3 to 100 sides or points. Draw one non-crossing outline with up to 256 points. The editor closes the outline automatically. For humanoids and the built-in cat, dog, rabbit and dragon, select “Use as the current robot’s body” to keep other parts while replacing the torso. Inspect exported meshes before printing, especially where parts meet a custom outline.
