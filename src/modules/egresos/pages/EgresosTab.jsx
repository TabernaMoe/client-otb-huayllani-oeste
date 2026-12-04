import { useState } from 'react';
import { BanknotesIcon } from '@heroicons/react/24/outline';
import {
  ArrowUpRightIcon,
  ReceiptPercentIcon,
} from '@heroicons/react/24/outline';

import TabsComponent from '../../../components/TabsComponent';
import CategoriasEgresoPage from './CategoriasEgresoPage';
import RegistrarEgresoPage from './RegistrarEgresoPage';

const TABS = [
  {
    value: 'gastos',
    label: 'Gastos',
    icon: ReceiptPercentIcon,
  },
  {
    value: 'egresos',
    label: 'Egresos',
    icon: ArrowUpRightIcon,
  },
];

export default function FinanzasPage() {
  const [activeTab, setActiveTab] = useState('gastos');

  return (
    <div className="space-y-5">
      <TabsComponent tabs={TABS} value={activeTab} onChange={setActiveTab} />

      {activeTab === 'gastos' && <CategoriasEgresoPage />}

      {activeTab === 'egresos' && <RegistrarEgresoPage />}
    </div>
  );
}
