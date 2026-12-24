const STORAGE_KEY = 'PORTAL_TOOLS';

function getTools() {
  const raw = PropertiesService.getScriptProperties().getProperty(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
}

function saveTools(tools) {
  PropertiesService.getScriptProperties().setProperty(STORAGE_KEY, JSON.stringify(tools));
  return tools;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonResponse({ ok: true, tools: getTools() });
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const action = body.action;

    if (action === 'add') {
      const name = String(body.name || '').trim();
      const description = String(body.description || '').trim();
      const url = String(body.url || '').trim();

      if (!name || !url) {
        return jsonResponse({ ok: false, error: 'Tool name and URL are required.' });
      }
      if (!/^https:\/\//i.test(url)) {
        return jsonResponse({ ok: false, error: 'URL must start with https://' });
      }

      const tools = getTools();
      const baseId = name.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'tool';
      const id = tools.some(t => t.id === baseId) ? `${baseId}_${Date.now()}` : baseId;
      tools.push({ id, name, description, url });
      return jsonResponse({ ok: true, tools: saveTools(tools) });
    }

    if (action === 'remove') {
      const id = String(body.id || '');
      const tools = getTools().filter(t => t.id !== id);
      return jsonResponse({ ok: true, tools: saveTools(tools) });
    }

    return jsonResponse({ ok: false, error: 'Unknown action.' });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || 'Server error.' });
  }
}
