import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_CONTENT } from '../data/defaultContent.js';
import { DatabaseState } from '../types/index.js';

const IS_VERCEL = process.env.VERCEL === '1' || Boolean(process.env.VERCEL_ENV);
const SEED_DB_FILE = path.resolve(process.cwd(), 'backend', 'data', 'db.json');
const DATA_DIR = IS_VERCEL
  ? path.join('/tmp', 'pixelforge-data')
  : path.resolve(process.cwd(), 'backend', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');

export function getUploadsDir(): string {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  return UPLOADS_DIR;
}

function cloneDefault(): DatabaseState {
  return JSON.parse(JSON.stringify(DEFAULT_CONTENT)) as DatabaseState;
}

class JsonStore {
  private state: DatabaseState;

  constructor() {
    this.state = this.load();
  }

  private load(): DatabaseState {
    try {
      const sourceFile = fs.existsSync(DB_FILE)
        ? DB_FILE
        : IS_VERCEL && fs.existsSync(SEED_DB_FILE)
          ? SEED_DB_FILE
          : null;

      if (!sourceFile) {
        const fresh = cloneDefault();
        this.persist(fresh);
        return fresh;
      }
      const raw = fs.readFileSync(sourceFile, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<DatabaseState>;
      const fallback = cloneDefault();
      let portfolio =
        Array.isArray(parsed.portfolio) && parsed.portfolio.length > 0
          ? parsed.portfolio
          : fallback.portfolio;

      // Enrich legacy 5-item seed with newly added Category A & Category B sample projects
      if (portfolio.length <= 5) {
        const existingIds = new Set(portfolio.map((p) => p.id));
        const additions = fallback.portfolio.filter((p) => !existingIds.has(p.id));
        if (additions.length > 0) {
          portfolio = [...portfolio, ...additions];
        }
      }

      const mergedSettings = { ...fallback.settings, ...(parsed.settings || {}) };
      if (
        !mergedSettings.freelancerAvatarUrl ||
        mergedSettings.freelancerAvatarUrl === '/src/assets/images/freelancer_portrait_editorial_1796183712070.jpg'
      ) {
        mergedSettings.freelancerAvatarUrl = fallback.settings.freelancerAvatarUrl;
      }

      return {
        adminUsername: parsed.adminUsername ?? null,
        adminPasswordHash: parsed.adminPasswordHash ?? null,
        settings: mergedSettings,
        services: Array.isArray(parsed.services) && parsed.services.length > 0 ? parsed.services : fallback.services,
        portfolio,
        blogPosts: Array.isArray(parsed.blogPosts) && parsed.blogPosts.length > 0 ? parsed.blogPosts : fallback.blogPosts,
        testimonials:
          Array.isArray(parsed.testimonials) && parsed.testimonials.length > 0
            ? parsed.testimonials
            : fallback.testimonials,
        faqs: Array.isArray(parsed.faqs) && parsed.faqs.length > 0 ? parsed.faqs : fallback.faqs,
        quotes: Array.isArray(parsed.quotes) ? parsed.quotes : [],
        contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      };
    } catch {
      return cloneDefault();
    }
  }

  private persist(nextState: DatabaseState): void {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tempFile = `${DB_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(nextState, null, 2), 'utf-8');
    fs.renameSync(tempFile, DB_FILE);
  }

  getState(): DatabaseState {
    return this.state;
  }

  update(mutator: (draft: DatabaseState) => void): DatabaseState {
    mutator(this.state);
    this.persist(this.state);
    return this.state;
  }
}

export const store = new JsonStore();
