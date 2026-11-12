import { Inject, Injectable } from '@nestjs/common';
import { UUID_PROVIDER } from '../common/uuid.provider';

@Injectable()
export class TestUuidService {
  constructor(
    // @Inject(token): 3ala 5ater el provider token mte3ou string ('UUID_GENERATOR') mouch classe,
    // Nest ma ya3rafch yinjecti wa7do => lazem n9olou b @Inject esm el token.
    // generateUuid ya3ni fonction () => string (hiya uuidv4)
    @Inject(UUID_PROVIDER.provide)
    private readonly generateUuid: () => string,
  ) {}

  test(): string {
    const uuid = this.generateUuid(); // kol appel yarja3 uuid jdid
    console.log('UUID généré :', uuid);
    return uuid;
  }
}
