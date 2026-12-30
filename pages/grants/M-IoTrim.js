import { GrantDetail } from '../../components/GrantDetail';
import nntiImg from '../../images/grants/nnti.png';

const title = 'M-IoTrim';

export default function MIotrimGrant() {
  return (
    <GrantDetail
      title={title}
      description="A Huawei-UCL NNTI Joint Laboratory Base Exploratory Project translating IoTrim into a home gateway for real-world medical IoT trials."
      image={nntiImg}
      imageAlt="Huawei NNTI Joint Laboratory"
    >
      <p><strong>Principal Investigator:</strong> Dr Anna Maria Mandalari</p>
      <p><strong>Researcher:</strong> Yuanyuan Zhou</p>
      <p><strong>Institution:</strong> University College London (UCL)</p>
      <p><strong>Funder:</strong> Huawei-UCL NNTI Joint Laboratory</p>
      <p><strong>Scheme:</strong> Base Exploratory Project</p>
      <p><strong>Partners:</strong> NHS; UK Dementia Research Institute</p>
      <p><strong>Duration:</strong> 1 February 2025 – 31 January 2028</p>
      <p><strong>Keywords:</strong> Internet of Things, medical IoT, machine learning</p>

      <section className="mt-5">
        <h3 className="text-primary">Abstract</h3>
        <p>
          Internet of Things (IoT) devices are increasingly used in health and medical settings, providing
          monitoring and home care for conditions including elderly care. These devices rely on personal data,
          continuous internet connectivity and embedded machine learning (ML) models, and their data is often
          exposed through manufacturer cloud services, increasing security and privacy risks.
        </p>
        <p>
          We previously developed IoTrim, an open-source, crowdsourced, ML-based solution that blocks unwanted
          traffic, non-essential network destinations and leakage of Personally Identifiable Information (PII).
          However, our experiments are still limited to the testbed and do not reflect a patient’s everyday
          usage patterns, so it is time to move towards real-world trials.
        </p>
        <p>
          This project translates the lab-based platform into a home gateway setting ready for real-world trials.
          We will adopt lightweight ML models, integrate the crowdsourced component, and gather device behaviour
          analytics in a privacy-preserving way through Federated Learning (FL). Working with the NHS and the UK
          Dementia Research Institute, we aim to provide a simple, intuitive interface for patients.
        </p>
      </section>

      <section className="mt-4">
        <h3 className="text-primary">Objectives</h3>
        <ol>
          <li>Port and evaluate the latest security threat analysis and privacy features on a real industrial gateway (m-IoTrim).</li>
          <li>Implement and evaluate the feasibility of crowdsourcing IoT behavioural insights using FL.</li>
          <li>Run demonstrator use cases with NHS patients and UK Dementia Research Institute volunteers.</li>
        </ol>
      </section>

      <section className="mt-4">
        <h3 className="text-primary">Funding Acknowledgement</h3>
        <p>
          This work is supported by a Huawei-UCL NNTI Joint Laboratory Base Exploratory Project award.
        </p>
      </section>
    </GrantDetail>
  );
}
