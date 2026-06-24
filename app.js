async function generateSaaS() {
    const btn = document.getElementById('btn-generate');
    const status = document.getElementById('status-msg');
    
    // Get inputs
    const appName = document.getElementById('in-appname').value.trim();
    const appShort = document.getElementById('in-appshort').value.trim();
    const orgName = document.getElementById('in-org').value.trim();
    const author = document.getElementById('in-author').value.trim();
    const dbUrl = document.getElementById('in-dburl').value.trim();
    const dbKey = document.getElementById('in-dbkey').value.trim();

    try {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Bundling Platform...';
        status.className = 'text-center text-sm font-bold mt-4 text-blue-600';
        status.innerText = 'Fetching base template...';
        status.classList.remove('hidden');

        // Fetch the pre-compiled template mapping
        const response = await fetch('template.json');
        if (!response.ok) throw new Error("Could not load base platform template.");
        const template = await response.json();

        status.innerText = 'Applying client configurations...';

        const zip = new JSZip();

        // Iterate through all files in the template
        for (const [filePath, content] of Object.entries(template)) {
            if (content.startsWith('base64:')) {
                // Binary file (images, icons)
                const base64Data = content.replace('base64:', '');
                zip.file(filePath, base64Data, { base64: true });
            } else if (content.startsWith('utf8:')) {
                // Text file (HTML, JS, CSS, SQL, JSON, MD)
                let text = content.replace('utf8:', '');
                
                // Inject custom tenant configurations globally
                text = text.replace(/\{\{APP_NAME\}\}/g, appName);
                text = text.replace(/\{\{APP_SHORT_NAME\}\}/g, appShort);
                text = text.replace(/\{\{ORG_NAME\}\}/g, orgName);
                text = text.replace(/\{\{AUTHOR_NAME\}\}/g, author);
                text = text.replace(/\{\{SUPABASE_URL\}\}/g, dbUrl);
                text = text.replace(/\{\{SUPABASE_KEY\}\}/g, dbKey);
                
                zip.file(filePath, text);
            }
        }

        status.innerText = 'Compressing archive...';

        // Generate the ZIP
        const blob = await zip.generateAsync({ type: "blob" });
        
        // Save the file
        const cleanName = appShort.toLowerCase().replace(/[^a-z0-9]/g, '_');
        saveAs(blob, `${cleanName}_saas_platform.zip`);

        status.className = 'text-center text-sm font-bold mt-4 text-green-600';
        status.innerHTML = `<i class="fas fa-check-circle"></i> Successfully generated ${cleanName}_saas_platform.zip!`;

    } catch (err) {
        console.error(err);
        status.className = 'text-center text-sm font-bold mt-4 text-red-600';
        status.innerText = 'Error: ' + err.message;
    } finally {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-magic"></i> Generate & Download Platform Code';
    }
}
