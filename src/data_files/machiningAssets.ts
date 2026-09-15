import heroImage from '@images/hero-banner.avif'; // ← 首页/关于页共用新设计版大图（4:3，含Logo与文字，不可裁切）
import capabilitiesImage from '@images/features-image.avif';
import equipmentImage from '@images/automated-tools.avif';
import casesImage from '@images/cases-hero.avif'; // ← 案例页首图更换为车间实拍（修改意见2）
import qualityImage from '@images/using-tools.avif';
import capabilitiesImage2 from '@images/capabilities-2.avif';
import equipmentImage2 from '@images/equipment-2.avif';
import equipmentImage3 from '@images/equipment-3.avif';
import equipmentImage4 from '@images/equipment-4.avif';
import caseImage2 from '@images/case-2.avif';
import caseImage3 from '@images/case-3.avif';
import caseImage4 from '@images/case-4.avif';
import caseImage5 from '@images/case-5.avif';
import qualityImage2 from '@images/quality-2.avif';
import qualityImage3 from '@images/quality-3.avif';
import qualityImage4 from '@images/quality-4.avif';
import caseSus420Image from '@images/case-sus420.avif'; // ← 案例卡：SUS420 精密零件
import caseCameraFixtureImage from '@images/case-camera-fixture.avif'; // ← 案例卡：摄像头精密夹具
import caseSus304Image from '@images/case-sus304.avif'; // ← 案例卡：SUS304 非磁性夹具
import toolholdersImage from '@images/equipment-toolholders.avif'; // ← 设备页参数区右图
import equipCnc850Image from '@images/equip-cnc850.avif'; // ← 设备卡：850 型 CNC
import equipDrilltap650Image from '@images/equip-drilltap650.avif'; // ← 设备卡：650 型钻攻
import equipMillingGrindingImage from '@images/equip-milling-grinding.avif'; // ← 设备卡：铣削与磨削
import equipInspectionImage from '@images/equip-inspection.avif'; // ← 设备卡：影像与高度检测
import equipAuxiliaryImage from '@images/equip-auxiliary.avif'; // ← 设备卡：辅助加工
import equipWorkshopImage from '@images/equip-workshop.avif'; // ← 设备卡：生产现场
import lfLogoImage from '@images/lf-logo.png'; // ← LF 公司 Logo（透明底）

export const pageImages = {
  hero: heroImage,
  capabilities: capabilitiesImage,
  equipment: equipmentImage,
  cases: casesImage,
  quality: qualityImage,
};

export const lfLogo = lfLogoImage;

// 加工能力页相关图片（首图 + 备选）
export const capabilitiesGallery = [capabilitiesImage, capabilitiesImage2];

// 设备实拍图集（用于设备页照片卡片、质量页等）
export const equipmentGallery = [
  equipmentImage,
  equipmentImage2,
  equipmentImage3,
  equipmentImage4,
];

// 设备页"设备与现场信息"6 张卡片一一对应（修改意见2）
export const equipmentPhotos = [
  equipCnc850Image,
  equipDrilltap650Image,
  equipMillingGrindingImage,
  equipInspectionImage,
  equipAuxiliaryImage,
  equipWorkshopImage,
];

// 设备页参数区右侧配图（刀柄实拍）
export { toolholdersImage };

// 案例 / 产品实拍图集（备用）
export const caseGallery = [
  casesImage,
  caseImage2,
  caseImage3,
  caseImage4,
  caseImage5,
];

// 首页与案例页案例卡片一一对应 3 张图（修改意见2）
export const caseCards = [caseSus420Image, caseCameraFixtureImage, caseSus304Image];

// 质量检测实拍图集（用于质量页、关于我们页）
export const qualityGallery = [
  qualityImage,
  qualityImage2,
  qualityImage3,
  qualityImage4,
];
