import { Controller, Post } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { SeedService } from "./seed.service";

@ApiTags("seed")
@Controller("api/admin")
export class SeedController {
  constructor(private readonly seedService: SeedService) {}

  @Post("seed")
  @ApiOperation({ summary: "Truncate and reseed benchmark tables from CSV" })
  async reseedDatabase() {
    const result = await this.seedService.reseedDatabase();

    return {
      ok: true,
      ...result,
    };
  }
}
