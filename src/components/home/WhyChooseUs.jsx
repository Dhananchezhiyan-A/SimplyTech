import {
  FaAward, FaProjectDiagram, FaUserShield, FaRocket,
  FaSync, FaExpand, FaHeadset, FaChartLine,
} from 'react-icons/fa';
import SectionTitle from '../common/SectionTitle';
import Card from '../common/Card';
import Counter from '../common/Counter';
import { COUNTERS, WHY_CHOOSE_US } from '../../utils/constants';

const icons = [FaAward, FaProjectDiagram, FaUserShield, FaRocket, FaSync, FaExpand, FaHeadset, FaChartLine];

const WhyChooseUs = () => (
  <section className="section-padding bg-accent section-divider" aria-labelledby="why-choose-heading">
    <div className="container-custom">
      <SectionTitle
        subtitle="Why Choose Us"
        title="Built for Enterprise Excellence"
        description="We deliver technology solutions with the precision and reliability that enterprise organizations demand."
      />

      <div className="mb-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_CHOOSE_US.map((item, i) => {
          const Icon = icons[i];
          return (
            <Card key={item.title}>
              <div className="mb-4 flex h-10 w-10 items-center justify-center border border-border bg-white text-primary">
                <Icon className="text-lg" aria-hidden="true" />
              </div>
              <h3 className="mb-2 font-semibold text-text">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{item.description}</p>
            </Card>
          );
        })}
      </div>

      <div id="why-choose-heading" className="grid gap-8 border border-border bg-white p-8 sm:grid-cols-2 lg:grid-cols-4">
        {COUNTERS.map((c) => (
          <Counter key={c.label} value={c.value} suffix={c.suffix} label={c.label} />
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
