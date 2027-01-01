import { Injectable } from '@nestjs/common';
import { LightStatus } from '../domain/light-status.entity';

@Injectable()
export class LightControlService {
  private readonly mockStatus = new LightStatus(true, 75);

  toggle() {
    this.mockStatus.toggle();
    return this.getWebStatus();
  }

  getMobileStatus() {
    return { isOn: this.mockStatus.isOn };
  }

  getWebStatus() {
    return {
      isOn: this.mockStatus.isOn,
      brightness: this.mockStatus.isOn ? this.mockStatus.brightness : 0,
    };
  }
}
