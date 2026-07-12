import { useState } from 'react';
import { CpuIcon, Loader2Icon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { MenuTooltip } from '../menu-tooltip';
import { device } from '@/libs/device';
import * as storage from '@/libs/storage';

export const SerialPort = () => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);

  async function selectSerial() {
    if (isLoading) return;
    setIsLoading(true);

    try {
      const port = await navigator.serial.requestPort({
        filters: [{ usbVendorId: 0x1a86, usbProductId: 0x7523 }] // CH340
      });
      await device.serialPort.init({ port });

      const info = port.getInfo();
      storage.setSerialPort(info.usbVendorId, info.usbProductId);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <MenuTooltip title={t('menu.serialPort', 'Serial Port')}>
      <div className="flex items-center justify-center text-neutral-300" onClick={selectSerial}>
        <div className="flex h-[28px] w-[28px] cursor-pointer items-center justify-center rounded text-neutral-300 hover:bg-neutral-700/70 hover:text-white">
          {isLoading ? <Loader2Icon className="animate-spin" size={18} /> : <CpuIcon size={18} />}
        </div>
      </div>
    </MenuTooltip>
  );
};
