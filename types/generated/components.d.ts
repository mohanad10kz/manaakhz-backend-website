import type { Schema, Struct } from '@strapi/strapi';

export interface SharedLanguage extends Struct.ComponentSchema {
  collectionName: 'components_shared_languages';
  info: {
    displayName: 'Language';
    icon: 'globe';
  };
  attributes: {
    level_ar: Schema.Attribute.String & Schema.Attribute.Required;
    level_en: Schema.Attribute.String & Schema.Attribute.Required;
    name_ar: Schema.Attribute.String & Schema.Attribute.Required;
    name_en: Schema.Attribute.String & Schema.Attribute.Required;
    percentage: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 0;
        },
        number
      >;
  };
}

export interface SharedWorkExperience extends Struct.ComponentSchema {
  collectionName: 'components_shared_work_experiences';
  info: {
    displayName: 'WorkExperience';
    icon: 'briefcase';
  };
  attributes: {
    description_ar: Schema.Attribute.Text;
    description_en: Schema.Attribute.Text;
    images: Schema.Attribute.Media<'images', true>;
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
      'shared.language': SharedLanguage;
      'shared.work-experience': SharedWorkExperience;
    }
  }
}
