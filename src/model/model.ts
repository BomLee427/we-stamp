export interface IUser {
  uid: string
  // email?: string
  // oauthKey?: string
  name: string
  icon?: IImageData
  // createdAt: number
}

export interface IImageData {
  uid: string
  user: IUser
  url: string
  path: string
  alt?: string
  // createdAt: number
}

export interface IStampPad {
  uid: string
  slug: string
  title: string
  description?: string
  color?: string
  thumbnail?: IImageData
  user: IUser
  goal: number
  column?: number
  row?: number
  records: IRecord[]
  // createdAt: number
}

export interface IRecord {
  uid: string
  stamp: IStamp
  memo?: string
  // createdAt: number
}

export interface IStamp {
  uid: string
  user: IUser | null
  image: IImageData
  // createdAt: number
}
