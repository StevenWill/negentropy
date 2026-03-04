import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';

export interface InvestmentRow {
  id: string;
  name: string;
  value: number;
}

export interface InvestmentsUiProps {
  investments: InvestmentRow[];
}

export function InvestmentsUi({ investments }: InvestmentsUiProps) {
  return (
    <DataTable value={investments} dataKey="id" stripedRows>
      <Column field="name" header="Investment" />
      <Column
        field="value"
        header="Value"
        body={(investment: InvestmentRow) =>
          investment.value.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
          })
        }
      />
    </DataTable>
  );
}

export default InvestmentsUi;
