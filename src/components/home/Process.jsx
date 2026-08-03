import SectionTitle from '../common/SectionTitle';
import { PROCESS_STEPS } from '../../utils/constants';

const Process = () => (
  <section className="section-padding bg-white section-divider" aria-labelledby="process-heading">
    <div className="container-custom">
      <SectionTitle
        subtitle="Our Process"
        title="A Proven Delivery Framework"
        description="Our structured seven-step methodology ensures consistent, high-quality outcomes for every engagement."
      />

      <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {PROCESS_STEPS.map((step, index) => (
          <li
            key={step.step}
            className="border border-border bg-white p-6 transition-colors hover:border-gray-300"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Step {String(step.step).padStart(2, '0')}
            </span>
            <h3
              id={index === 0 ? 'process-heading' : undefined}
              className="mt-2 text-lg font-semibold text-text"
            >
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
