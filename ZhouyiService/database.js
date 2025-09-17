// database.js
import mongoose, { Schema, model } from 'mongoose'

// 定义 Zhouyi_Info 集合的 Schema，字段与 LunarService 中 record 对象保持一致
const userZhouyiSchema = new Schema({
  email:        { type: String, required: true },
  nickname:         String,       // 对应 nickName
  gender:       String,
  relation:     String,
  solar:        String,
  solarTime:    String,
  lunar:        String,
  lunarTime:    String,
  currentResidence: String,
  prevJQName:   String,
  nextJQName:   String,
  tgYear:       String,
  dzYear:       String,
  tgMonth:      String,
  dzMonth:      String,
  tgDay:        String,
  dzDay:        String,
  tgTime:       String,
  dzTime:       String,
  gzYear:       String,
  gzMonth:      String,
  gzDay:        String,
  gzTime:       String,
  WuxingData:   Schema.Types.Mixed,
  zodiac:       String,
  naYinYear:    String,
  naYinMonth:   String,
  naYinDay:     String,
  naYinTime:    String,
  lucky:        {},
  industries_elements:{},
  PartnerElements:[],
});

// 固定用于 create 和 update 的 Model（集合名为 "Zhouyi_Info"）
const ZhouyiInfoModel = model('Zhouyi_Info', userZhouyiSchema, 'Zhouyi_Info');

/**
 * 根据条件查一条
 * @param {Object} filter 查询条件
 * @param {string} collection 集合名
 * @returns {Promise<Object>} 返回普通对象（lean）
 */
export function findOne(filter, collection) {
  if (!collection) throw new Error('Collection name is required');
  const DynamicModel = model(collection, userZhouyiSchema, collection);
  return DynamicModel.findOne(filter).lean();
}

/**
 * 通用批量查询
 * @param {Object} filter 查询条件
 * @param {string} collection 集合名
 * @returns {Promise<Array>} 返回普通对象数组（lean）
 */
export function findMany(filter, collection) {
  if (!collection) throw new Error('Collection name is required');
  const DynamicModel = model(collection, userZhouyiSchema, collection);
  return DynamicModel.find(filter).lean();
}

/**
 * 创建一条记录
 * @param {Object} data 要保存的数据
 * @returns {Promise<Object>} 返回创建后的文档
 */
export function create(data) {
  return ZhouyiInfoModel.create(data);
}

/**
 * 更新符合条件的记录
 * @param {Object} filter 查询条件
 * @param {Object} updateData 更新内容
 * @param {Object} [options] findOneAndUpdate 的选项如 { new: true }
 * @returns {Promise<Object>} 返回更新后的文档
 */
export function updateOne(filter, updateData, options = { new: true }) {
  return ZhouyiInfoModel.findOneAndUpdate(filter, updateData, options).lean();
}
