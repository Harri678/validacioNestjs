import { IsBoolean, IsInt, IsNumber, IsString, Min, MinLength } from "class-validator";

export class CreateIceCreamDto {

  @IsString()
  @MinLength(3)
  name: string;

  @IsInt()
  @Min(0)
  price: number;

  @IsNumber()
  @Min(0)
  weight: number;

  @IsBoolean()
  sugarFree: boolean;
}
