import { Hono } from 'hono'

const app = new Hono()

app.get('/install.sh', async (c) => {
  return c.redirect('https://raw.githubusercontent.com/EnvSync-Cloud/envsync/refs/heads/main/scripts/install.sh')
})

app.get('/install.ps1', async (c) => {
  return c.redirect('https://raw.githubusercontent.com/EnvSync-Cloud/envsync/refs/heads/main/scripts/install.ps1')
})

app.get('/versions', async (c) => {
  return c.redirect('https://api.github.com/repos/envsync-cloud/envsync/tags?per_page=120')
})

app.get('/latest', async (c) => {
  return c.redirect('https://api.github.com/repos/envsync-cloud/envsync/tags?per_page=1')
})

export default app
