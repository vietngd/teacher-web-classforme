import ReactionIconSrc from '@mfc/assests/icons/community/Reaction.svg'
import Reaction1IconSrc from '@mfc/assests/icons/community/Reaction (1).svg'
import Reaction2IconSrc from '@mfc/assests/icons/community/Reaction (2).svg'
import Reaction3IconSrc from '@mfc/assests/icons/community/Reaction (3).svg'
import Reaction4IconSrc from '@mfc/assests/icons/community/Reaction (4).svg'
import Reaction5IconSrc from '@mfc/assests/icons/community/Reaction (5).svg'
import { createSnackBar } from '../utils/snackbar'

export const memes = [
  { id: 'like', name: 'Thích', icon: ReactionIconSrc, color: '#4D67FF' },
  { id: 'love', name: 'Yêu thích', icon: Reaction1IconSrc, color: '#FD7D9E' },
  { id: 'lovelove', name: 'Thương thương', icon: Reaction2IconSrc, color: '#FD7D9E' },
  { id: 'wow', name: 'Wow', icon: Reaction3IconSrc, color: '#FD9725' },
  { id: 'haha', name: 'Haha', icon: Reaction4IconSrc, color: '#FD9725' },
  { id: 'sad', name: 'Buồn', icon: Reaction5IconSrc, color: '#FD9725' },
]
export const myGroups = [
  {
    avatar: 'https://storage.googleapis.com/mfc-public/images/community/thay_tuc.png',
    name: 'Nhóm Vật Lý thầy Mai Túc vào 10 (2023-2024)',
    time: 'Hoạt động 6 giờ trước',
    member: 84,
    activeMember: 56,
    id: 4,
  },
  {
    avatar: 'https://storage.googleapis.com/mfc-public/images/community/vanessa.png',
    name: 'Nhóm Tiếng Anh 101 cô Vanessa học buổi tối',
    time: 'Hoạt động 2 giờ trước',
    member: 186,
    activeMember: 68,
    id: 1,
  },
  {
    avatar: 'https://storage.googleapis.com/mfc-public/images/community/englist_101.png',
    name: 'Nhóm Tiếng Anh 101',
    time: 'Hoạt động 3 giờ trước',
    member: 193,
    activeMember: 49,
    id: 2,
  },
  {
    avatar: 'https://storage.googleapis.com/mfc-public/images/community/englist_basic.png',
    name: 'Nhóm Tiếng Anh cơ bản',
    time: 'Hoạt động 4 giờ trước',
    member: 206,
    activeMember: 102,
    id: 3,
  },
  {
    avatar: 'https://storage.googleapis.com/mfc-public/images/community/english_super.png',
    name: 'Nhóm Tiếng Anh siêu cấp',
    time: 'Hoạt động 7 giờ trước',
    member: 46,
    activeMember: 39,
    id: 5,
  },
  {
    avatar: 'https://storage.googleapis.com/mfc-public/images/community/english_thinking.png',
    name: 'Nhóm Tiếng Anh tư duy',
    time: 'Hoạt động 9 giờ trước',
    member: 101,
    activeMember: 64,
    id: 6,
  },
]

export const TabCommunity = [
  {
    name: 'Bảng tin nhóm',
    id: 1,
    type: 'feeds',
  },
  {
    name: 'Tin nổi bật',
    id: 2,
    type: 'popular',
  },
  {
    name: 'Bài viết của tôi',
    id: 3,
    type: 'my_post',
  },
  {
    name: 'Thành viên nhóm',
    id: 4,
    type: 'members',
  },
]

export const usersCommunity = [
  {
    name: 'Mai Văn Túc',
    id: 1,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Mai%20Va%CC%86n%20Tu%CC%81c.png',
  },
  {
    name: 'Trần Quang Anh',
    id: 2,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Tra%CC%82%CC%80n%20Quang%20Anh.png',
  },
  {
    name: 'Nguyễn Hà',
    id: 3,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Nguye%CC%82%CC%83n%20Ha%CC%80.png',
  },
  {
    name: 'Lê Khánh Huyền',
    id: 4,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Le%CC%82%20Kha%CC%81nh%20Huye%CC%82%CC%80n.png',
  },
  {
    name: 'Nguyễn Lê Bảo Ngọc',
    id: 5,
    avatar:
      'https://storage.googleapis.com/mfc-public/images/avatar/Nguye%CC%82%CC%83n%20Le%CC%82%20Ba%CC%89o%20Ngo%CC%A3c.png',
  },
  {
    name: 'Nguyễn Hồng Anh',
    id: 6,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Nguye%CC%82%CC%83n%20Ho%CC%82%CC%80ng%20Anh.png',
  },
  {
    name: 'Lê Thu Huyền',
    id: 7,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Le%CC%82%20Thu%20Huye%CC%82%CC%80n.png',
  },
  {
    name: 'Nguyễn Văn Nam',
    id: 8,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Nguye%CC%82%CC%83n%20Va%CC%86n%20Nam.png',
  },
  {
    name: 'Nguyễn Thị Hoa',
    id: 9,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Nguye%CC%82%CC%83n%20Thi%CC%A3%20Hoa.png',
  },
  {
    name: 'Nguyễn Thành Đạt',
    id: 10,
    avatar:
      'https://storage.googleapis.com/mfc-public/images/avatar/Nguye%CC%82%CC%83n%20Tha%CC%80nh%20%C4%90a%CC%A3t.png',
  },
  {
    name: 'Nguyễn Hữu Thắng',
    id: 11,
    avatar:
      'https://storage.googleapis.com/mfc-public/images/avatar/Nguye%CC%82%CC%83n%20Hu%CC%9B%CC%83u%20Tha%CC%86%CC%81ng.png',
  },
  {
    name: 'Nguyễn Hoàng',
    id: 12,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Nguye%CC%82%CC%83n%20Hoa%CC%80ng.png',
  },
  {
    name: 'Lê Hải',
    id: 13,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Le%CC%82%20Ha%CC%89i.png',
  },
  {
    name: 'Lê Hoài',
    id: 14,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Le%CC%82%20Hoa%CC%80i.png',
  },
  {
    name: 'Nguyễn Thế Anh',
    id: 15,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Nguye%CC%82%CC%83n%20The%CC%82%CC%81%20Anh.png',
  },
  {
    name: 'An Trần',
    id: 16,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/An%20Tra%CC%82%CC%80n.png',
  },
  {
    name: 'Vũ Lê Minh Anh',
    id: 17,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Vu%CC%83%20Le%CC%82%20Minh%20Anh.png',
  },
  {
    name: 'Lê Bảo Sơn',
    id: 18,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Le%CC%82%20Ba%CC%89o%20So%CC%9Bn.png',
  },
  {
    name: 'Hứa Đặng Tùng',
    id: 19,
    avatar:
      'https://storage.googleapis.com/mfc-public/images/avatar/Hu%CC%9B%CC%81a%20%C4%90a%CC%A3%CC%86ng%20Tu%CC%80ng.png',
  },
  {
    name: 'Nguyễn Hồng Minh',
    id: 20,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Nguye%CC%82%CC%83n%20Ho%CC%82%CC%80ng%20Minh.png',
  },
  {
    name: 'Hoàng Thảo Chi',
    id: 21,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Hoa%CC%80ng%20Tha%CC%89o%20Chi.png',
  },
  {
    name: 'Chu Quang Thảo',
    id: 22,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Chu%20Quang%20Tha%CC%89o.png',
  },
  {
    name: 'Mai Lê Anh',
    id: 23,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Mai%20Le%CC%82%20Anh.png',
  },
  {
    name: 'Nghiêm Đức Minh',
    id: 24,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Nghie%CC%82m%20%C4%90u%CC%9B%CC%81c%20Minh.png',
  },
  {
    name: 'Mai Nguyệt Anh',
    id: 25,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Mai%20Nguye%CC%A3%CC%82t%20Anh.png',
  },
  {
    name: 'Nguyễn Thị Lan',
    id: 26,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Nguye%CC%82%CC%83n%20Thi%CC%A3%20Lan.png',
  },
  {
    name: 'Lê Thị Cẩm Ly',
    id: 27,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/Le%CC%82%20Thi%CC%A3%20Ca%CC%82%CC%89m%20Ly.png',
  },
  {
    name: 'Đinh Hà My',
    id: 28,
    avatar: 'https://storage.googleapis.com/mfc-public/images/avatar/%C4%90inh%20Ha%CC%80%20My.png',
  },
  {
    name: 'Đỗ Đức Anh',
    id: 29,
    avatar:
      'https://storage.googleapis.com/mfc-public/images/avatar/%C4%90o%CC%82%CC%83%20%C4%90u%CC%9B%CC%81c%20Anh.png',
  },
]
export const validateFileSizeCommunity = (file: File | null): string | null => {
  if (!file) {
    return 'Không tìm thấy file'
  }

  const fileSizeInMB = file.size / (1024 * 1024)
  const maxSizeInMB = 5

  if (fileSizeInMB > maxSizeInMB) {
    return `Tệp bạn chọn đã vượt quá dung lượng tối đa ${maxSizeInMB}MB.`
  }

  return null
}

export const getSizeFile = (size: number | null): string => {
  if (!size) return '0 KB'

  const kilobytes = size / 1024
  const megabytes = kilobytes / 1024
  const gigabytes = megabytes / 1024

  if (gigabytes >= 1) {
    return `${gigabytes.toFixed(2)} GB`
  } else if (megabytes >= 1) {
    return `${megabytes.toFixed(2)} MB`
  } else if (kilobytes >= 1) {
    return `${kilobytes.toFixed(2)} KB`
  } else {
    return `${size.toFixed(2)} B`
  }
}

export const MEDIA_TYPES = { IMAGE: 'IMAGE', VIDEO: 'VIDEO', FILE: 'FILE', LINK: 'LINK' }
export const ROLES_DISPLAY = ['ADMIN', 'TEACHER', 'STUDENT']
export const ROLES_DISPLAY_ADMIN = ['ADMIN', 'TEACHER']
