import { investmentsService } from '@negentropy/investments-data-access';
import { InvestmentsUi } from '@negentropy/investments-ui';

export function InvestmentsFeature() {
  const investments = investmentsService.getAll();

  return <InvestmentsUi investments={investments} />;
}

export default InvestmentsFeature;
