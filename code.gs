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

function addTool(name, description, url, openMode) {
  name = String(name || '').trim();
  description = String(description || '').trim();
  url = String(url || '').trim();
  openMode = openMode === 'tab' ? 'tab' : 'embed';

  if (!name || !url) {
    throw new Error('Tool name and URL are required.');
  }
  if (!/^https:\/\//i.test(url)) {
    throw new Error('URL must start with https://');
  }

  const tools = getTools();
  const baseId = name.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'tool';
  const id = tools.some(t => t.id === baseId) ? `${baseId}_${Date.now()}` : baseId;

  tools.push({ id, name, description, url, openMode });
  PropertiesService.getScriptProperties().setProperty(STORAGE_KEY, JSON.stringify(tools));
  return tools;
}

function removeTool(id) {
  const tools = getTools().filter(t => t.id !== id);
  PropertiesService.getScriptProperties().setProperty(STORAGE_KEY, JSON.stringify(tools));
  return tools;
}

function doGet(e) {
  const template = HtmlService.createTemplateFromFile('Index');
  template.initialTools = getTools();
  template.initialPage = (e && e.parameter && e.parameter.page) || 'home';

  return template
    .evaluate()
    .setTitle('Main Portal')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
