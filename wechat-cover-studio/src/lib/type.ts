declare const brand: unique symbol

export type Brand<BaseType, BrandName extends string> = BaseType & {
  [brand]: BrandName
}
