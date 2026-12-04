
import Section from './Section';
import { Github, ExternalLink } from 'lucide-react';
import { personal as p } from '../data/personalInfo';

export default function GitHubActivity() {
  return (
    <Section
      id="github"
      alt
      eyebrow="08 / github"
      title="GitHub activity."
    >
      <div className="card p-8 sm:p-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Github size={30} className="text-acc2" />
              <h3 className="text-xl font-semibold">
                Explore my GitHub.
              </h3>
            </div>

            <p className="text-mute max-w-xl leading-relaxed">
              I regularly work on backend development projects,
              REST APIs, authentication systems, and database-driven
              applications. Explore my repositories to see my code
              and development work.
            </p>
          </div>

          <a
            className="btn btn-s inline-flex items-center gap-2 shrink-0"
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={17} />
            Visit GitHub
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </Section>
  );
}
