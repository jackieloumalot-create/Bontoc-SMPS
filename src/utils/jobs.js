const STORAGE_KEY = 'smps-demo-jobs'

export function getJobs() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveJob(job) {
  const jobs = getJobs()
  localStorage.setItem(STORAGE_KEY, JSON.stringify([job, ...jobs]))
}

export function findJob(reference) {
  return getJobs().find((job) => job.reference.toLowerCase() === reference.toLowerCase())
}

export function createReference() {
  const suffix = Math.floor(1000 + Math.random() * 9000)
  return `SMPS-${new Date().getFullYear()}-${suffix}`
}
