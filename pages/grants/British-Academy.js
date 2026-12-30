import { GrantDetail } from '../../components/GrantDetail';
import baImg from '../../images/grants/british-academy.png';

const title = 'Pump Priming Collaboration between UK and EU Partners 2025-26';

export default function BritishAcademyGrant() {
  return (
    <GrantDetail
      title={title}
      description="A British Academy Pump Priming Collaboration between UK and EU Partners award, 2025-2026."
      image={baImg}
      imageAlt="The British Academy"
    >
      <p><strong>Principal Investigator:</strong> Dr Anna Maria Mandalari</p>
      <p><strong>Institution:</strong> University College London (UCL)</p>
      <p><strong>Funder:</strong> The British Academy</p>
      <p><strong>Funding:</strong> £9,811.95</p>
      <p><strong>Duration:</strong> 2025-2026</p>

      <section className="mt-4">
        <h3 className="text-primary">Funding Acknowledgement</h3>
        <p>
          This project is supported by the British Academy’s Pump Priming Collaboration between UK and EU
          Partners 2025-26 Programme.
        </p>
      </section>
    </GrantDetail>
  );
}
