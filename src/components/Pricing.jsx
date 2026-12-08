const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    perks: ['Unlimited someday list', 'One Monday plan a week', 'Up to 3 steps per plan'],
  },
  {
    name: 'Pro',
    price: '$4',
    period: 'per month',
    perks: ['Everything in Free', 'Calendar sync', 'Custom plan size and day', 'Progress history'],
    featured: true,
  },
  {
    name: 'Team',
    price: '$8',
    period: 'per person / month',
    perks: ['Everything in Pro', 'Shared someday lists', 'Team Monday check-in'],
  },
];

export default function Pricing() {
  return (
    <section id="pricing">
      <div className="wrap">
        <h2>Pricing</h2>
        <div className="features">
          {PLANS.map((plan) => (
            <div className={`card plan${plan.featured ? ' plan-featured' : ''}`} key={plan.name}>
              <h3>{plan.name}</h3>
              <p className="plan-price">
                <strong>{plan.price}</strong> {plan.period}
              </p>
              <ul>
                {plan.perks.map((perk) => (
                  <li key={perk}>{perk}</li>
                ))}
              </ul>
              <a className="btn" href="#signup">
                {plan.name === 'Free' ? 'Get early access' : `Join for ${plan.name}`}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
