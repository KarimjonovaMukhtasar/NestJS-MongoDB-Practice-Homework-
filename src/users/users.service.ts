import { Injectable } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { InjectModel } from "@nestjs/mongoose";
import { User } from "./schema/user.schema";
import { Document, Model } from "mongoose";

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<Document>) {}

  async create(payload: User) {
    const newUser1 = new this.userModel(payload);
    await newUser1.save();
    return {
      success: true,
      message: `SUCCESSFULLY CREATED A NEW USER`,
      data2: newUser1
    };
  }

  async findAll() {
    const users = await this.userModel.find();
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED THE USERS!`,
      data: users
    };
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
