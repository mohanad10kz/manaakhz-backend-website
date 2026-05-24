import type { Schema, Struct } from '@strapi/strapi';

export interface SharedWorkExperience extends Struct.ComponentSchema {
  collectionName: 'components_shared_work_experiences';
  info: {
    displayName: 'WorkExperience';
    icon: 'briefcase';
  };
  attributes: {
    description_ar: Schema.Attribute.Text;
    description_en: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    period_ar: Schema.Attribute.String;
    period_en: Schema.Attribute.String;
    place_ar: Schema.Attribute.String;
    place_en: Schema.Attribute.String;
    role_ar: Schema.Attribute.String;
    role_en: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.work-experience': SharedWorkExperience;
    }
  }
}
