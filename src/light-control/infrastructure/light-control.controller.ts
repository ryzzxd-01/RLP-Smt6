import { Controller, Get, HttpCode, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { LightControlService } from '../application/light-control.service';

@Controller('light-control')
@UseGuards(AuthGuard('jwt'))
export class LightControlController {
  constructor(private readonly lightControlService: LightControlService) {}

  @Post('toggle')
  @HttpCode(200)
  toggle() {
    return this.lightControlService.toggle();
  }

  @Get('mobile')
  getMobileView() {
    return this.lightControlService.getMobileStatus();
  }

  @Get('web')
  getWebView() {
    return this.lightControlService.getWebStatus();
  }
}
