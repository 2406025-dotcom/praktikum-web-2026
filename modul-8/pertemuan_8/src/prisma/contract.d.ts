import type {
  CodecTypes as MysqlTypes,
  ColumnTypesFromStorage,
  Contract as ContractType,
  ContractWithTypeMaps,
  ExecutionHashBase,
  FieldTypesFromDomain,
  NamespaceId,
  ProfileHashBase,
  RelationKeys,
  StorageHashBase,
  TypeMaps as TypeMapsType,
} from '@prisma/orm-mysql/contract-types';

export type StorageHash =
  StorageHashBase<'8a5df3cc08b54aeca5d06776a973e62dd6ec2099efb25b506698a925153cd5cf'>;
export type ExecutionHash = ExecutionHashBase<string>;
export type ProfileHash =
  ProfileHashBase<'5212eb1a1220f2d24de13f4efadd4c703f3a1098a5f57e09da0dc26ebb7201d0'>;

export type CodecTypes = MysqlTypes;
export type LaneCodecTypes = CodecTypes;
export type QueryOperationTypes = Record<string, never>;
export type AggregateTypes = {
  readonly avg: {
    readonly byCodec: {
      readonly 'mysql/bigint@1': { readonly output: 'mysql/double@1'; readonly nullable: true };
      readonly 'mysql/bigintnumber@1': {
        readonly output: 'mysql/double@1';
        readonly nullable: true;
      };
      readonly 'mysql/double@1': { readonly output: 'mysql/double@1'; readonly nullable: true };
      readonly 'mysql/int@1': { readonly output: 'mysql/double@1'; readonly nullable: true };
    };
  };
  readonly count: {
    readonly byCodec: {};
    readonly withoutInput: { readonly output: 'mysql/bigintnumber@1'; readonly nullable: false };
    readonly anyInput: { readonly output: 'mysql/bigintnumber@1'; readonly nullable: false };
  };
  readonly countBigInt: {
    readonly byCodec: {};
    readonly withoutInput: { readonly output: 'mysql/bigint@1'; readonly nullable: false };
    readonly anyInput: { readonly output: 'mysql/bigint@1'; readonly nullable: false };
  };
  readonly max: {
    readonly byCodec: {
      readonly 'mysql/bigint@1': { readonly output: 'mysql/bigint@1'; readonly nullable: true };
      readonly 'mysql/bigintnumber@1': {
        readonly output: 'mysql/bigintnumber@1';
        readonly nullable: true;
      };
      readonly 'mysql/date-string@1': {
        readonly output: 'mysql/date-string@1';
        readonly nullable: true;
      };
      readonly 'mysql/date-temporal@1': {
        readonly output: 'mysql/date-temporal@1';
        readonly nullable: true;
      };
      readonly 'mysql/datetime-string@1': {
        readonly output: 'mysql/datetime-string@1';
        readonly nullable: true;
      };
      readonly 'mysql/datetime-temporal@1': {
        readonly output: 'mysql/datetime-temporal@1';
        readonly nullable: true;
      };
      readonly 'mysql/datetime@1': { readonly output: 'mysql/datetime@1'; readonly nullable: true };
      readonly 'mysql/decimal@1': { readonly output: 'mysql/decimal@1'; readonly nullable: true };
      readonly 'mysql/double@1': { readonly output: 'mysql/double@1'; readonly nullable: true };
      readonly 'mysql/enum@1': { readonly output: 'mysql/enum@1'; readonly nullable: true };
      readonly 'mysql/int@1': { readonly output: 'mysql/int@1'; readonly nullable: true };
      readonly 'mysql/text@1': { readonly output: 'mysql/text@1'; readonly nullable: true };
      readonly 'mysql/time-string@1': {
        readonly output: 'mysql/time-string@1';
        readonly nullable: true;
      };
      readonly 'mysql/time-temporal@1': {
        readonly output: 'mysql/time-temporal@1';
        readonly nullable: true;
      };
      readonly 'mysql/timestamp-date@1': {
        readonly output: 'mysql/timestamp-date@1';
        readonly nullable: true;
      };
      readonly 'mysql/timestamp-string@1': {
        readonly output: 'mysql/timestamp-string@1';
        readonly nullable: true;
      };
      readonly 'mysql/timestamp-temporal@1': {
        readonly output: 'mysql/timestamp-temporal@1';
        readonly nullable: true;
      };
      readonly 'sql/char@1': { readonly output: 'sql/char@1'; readonly nullable: true };
      readonly 'sql/varchar@1': { readonly output: 'sql/varchar@1'; readonly nullable: true };
    };
  };
  readonly min: {
    readonly byCodec: {
      readonly 'mysql/bigint@1': { readonly output: 'mysql/bigint@1'; readonly nullable: true };
      readonly 'mysql/bigintnumber@1': {
        readonly output: 'mysql/bigintnumber@1';
        readonly nullable: true;
      };
      readonly 'mysql/date-string@1': {
        readonly output: 'mysql/date-string@1';
        readonly nullable: true;
      };
      readonly 'mysql/date-temporal@1': {
        readonly output: 'mysql/date-temporal@1';
        readonly nullable: true;
      };
      readonly 'mysql/datetime-string@1': {
        readonly output: 'mysql/datetime-string@1';
        readonly nullable: true;
      };
      readonly 'mysql/datetime-temporal@1': {
        readonly output: 'mysql/datetime-temporal@1';
        readonly nullable: true;
      };
      readonly 'mysql/datetime@1': { readonly output: 'mysql/datetime@1'; readonly nullable: true };
      readonly 'mysql/decimal@1': { readonly output: 'mysql/decimal@1'; readonly nullable: true };
      readonly 'mysql/double@1': { readonly output: 'mysql/double@1'; readonly nullable: true };
      readonly 'mysql/enum@1': { readonly output: 'mysql/enum@1'; readonly nullable: true };
      readonly 'mysql/int@1': { readonly output: 'mysql/int@1'; readonly nullable: true };
      readonly 'mysql/text@1': { readonly output: 'mysql/text@1'; readonly nullable: true };
      readonly 'mysql/time-string@1': {
        readonly output: 'mysql/time-string@1';
        readonly nullable: true;
      };
      readonly 'mysql/time-temporal@1': {
        readonly output: 'mysql/time-temporal@1';
        readonly nullable: true;
      };
      readonly 'mysql/timestamp-date@1': {
        readonly output: 'mysql/timestamp-date@1';
        readonly nullable: true;
      };
      readonly 'mysql/timestamp-string@1': {
        readonly output: 'mysql/timestamp-string@1';
        readonly nullable: true;
      };
      readonly 'mysql/timestamp-temporal@1': {
        readonly output: 'mysql/timestamp-temporal@1';
        readonly nullable: true;
      };
      readonly 'sql/char@1': { readonly output: 'sql/char@1'; readonly nullable: true };
      readonly 'sql/varchar@1': { readonly output: 'sql/varchar@1'; readonly nullable: true };
    };
  };
  readonly sum: {
    readonly byCodec: {
      readonly 'mysql/bigint@1': {
        readonly output: 'mysql/bigintnumber@1';
        readonly nullable: true;
      };
      readonly 'mysql/bigintnumber@1': {
        readonly output: 'mysql/bigintnumber@1';
        readonly nullable: true;
      };
      readonly 'mysql/decimal@1': { readonly output: 'mysql/decimal@1'; readonly nullable: true };
      readonly 'mysql/double@1': { readonly output: 'mysql/double@1'; readonly nullable: true };
      readonly 'mysql/int@1': { readonly output: 'mysql/bigintnumber@1'; readonly nullable: true };
    };
  };
  readonly sumBigInt: {
    readonly byCodec: {
      readonly 'mysql/bigint@1': { readonly output: 'mysql/bigint@1'; readonly nullable: true };
      readonly 'mysql/bigintnumber@1': {
        readonly output: 'mysql/bigint@1';
        readonly nullable: true;
      };
      readonly 'mysql/int@1': { readonly output: 'mysql/bigint@1'; readonly nullable: true };
    };
  };
};
type DefaultLiteralValue<CodecId extends string, Encoded> = CodecId extends keyof CodecTypes
  ? Encoded extends CodecTypes[CodecId]['json']
    ? Encoded
    : CodecTypes[CodecId]['json']
  : Encoded;
type ParameterizedOutputTypeFunctions = never;

type FieldTypeOverrides = {};
export type FieldOutputTypes = FieldTypesFromDomain<
  ContractBase['domain']['namespaces'],
  CodecTypes,
  ParameterizedOutputTypeFunctions,
  FieldTypeOverrides,
  'output',
  ContractBase['storage']['namespaces']
>;
export type FieldInputTypes = FieldTypesFromDomain<
  ContractBase['domain']['namespaces'],
  CodecTypes,
  ParameterizedOutputTypeFunctions,
  FieldTypeOverrides,
  'input',
  ContractBase['storage']['namespaces']
>;
type ColumnTypeOverrides = {};
export type StorageColumnTypes = ColumnTypesFromStorage<
  ContractBase['storage'],
  CodecTypes,
  ParameterizedOutputTypeFunctions,
  ColumnTypeOverrides,
  'output'
>;
export type StorageColumnInputTypes = ColumnTypesFromStorage<
  ContractBase['storage'],
  CodecTypes,
  ParameterizedOutputTypeFunctions,
  ColumnTypeOverrides,
  'input'
>;

export namespace Models {
  export type Post = {
    authorId: FieldOutputTypes['__unbound__']['Post']['authorId'];
    content: FieldOutputTypes['__unbound__']['Post']['content'];
    createdAt: FieldOutputTypes['__unbound__']['Post']['createdAt'];
    id: FieldOutputTypes['__unbound__']['Post']['id'];
    title: FieldOutputTypes['__unbound__']['Post']['title'];
    author: User;
    readonly [RelationKeys]?: 'author';
  };
  export type User = {
    createdAt: FieldOutputTypes['__unbound__']['User']['createdAt'];
    email: FieldOutputTypes['__unbound__']['User']['email'];
    id: FieldOutputTypes['__unbound__']['User']['id'];
    name: FieldOutputTypes['__unbound__']['User']['name'];
    nim: FieldOutputTypes['__unbound__']['User']['nim'];
    password: FieldOutputTypes['__unbound__']['User']['password'];
    role: FieldOutputTypes['__unbound__']['User']['role'];
    username: FieldOutputTypes['__unbound__']['User']['username'];
    posts: Post[];
    readonly [RelationKeys]?: 'posts';
  };
}

export declare const models: {
  Post: Models.Post;
  User: Models.User;
};

export type TypeMaps = TypeMapsType<
  CodecTypes,
  QueryOperationTypes,
  FieldOutputTypes,
  FieldInputTypes,
  StorageColumnTypes,
  StorageColumnInputTypes,
  AggregateTypes
>;

type ContractBase = Omit<
  ContractType<{
    readonly namespaces: {
      readonly __unbound__: {
        readonly id: '__unbound__';
        readonly kind: 'mysql-namespace';
        readonly entries: {
          readonly table: {
            readonly post: {
              columns: {
                readonly authorId: {
                  readonly dataType: 'mysql/int';
                  readonly codecId: 'mysql/int@1';
                  readonly nullable: false;
                  readonly many: false;
                };
                readonly content: {
                  readonly dataType: 'mysql/varchar';
                  readonly codecId: 'sql/varchar@1';
                  readonly nullable: true;
                  readonly typeParams: { readonly length: 191 };
                  readonly many: false;
                };
                readonly createdAt: {
                  readonly dataType: 'mysql/datetime';
                  readonly codecId: 'mysql/datetime@1';
                  readonly nullable: false;
                  readonly default: { readonly kind: 'function'; readonly expression: 'now()' };
                  readonly typeParams: { readonly precision: 3 };
                  readonly many: false;
                };
                readonly id: {
                  readonly dataType: 'mysql/int';
                  readonly codecId: 'mysql/int@1';
                  readonly nullable: false;
                  readonly default: {
                    readonly kind: 'function';
                    readonly expression: 'autoincrement()';
                  };
                  readonly many: false;
                };
                readonly title: {
                  readonly dataType: 'mysql/varchar';
                  readonly codecId: 'sql/varchar@1';
                  readonly nullable: false;
                  readonly typeParams: { readonly length: 191 };
                  readonly many: false;
                };
              };
              primaryKey: { readonly columns: readonly ['id'] };
              uniques: readonly [];
              indexes: readonly [
                {
                  readonly name: 'post_authorId_idx_e47547ed';
                  readonly prefix: 'post_authorId_idx';
                  readonly columns: readonly ['authorId'];
                  readonly unique: false;
                },
              ];
              foreignKeys: readonly [
                {
                  readonly source: {
                    readonly namespaceId: '__unbound__' & NamespaceId;
                    readonly tableName: 'post';
                    readonly columns: readonly ['authorId'];
                  };
                  readonly target: {
                    readonly namespaceId: '__unbound__' & NamespaceId;
                    readonly tableName: 'user';
                    readonly columns: readonly ['id'];
                  };
                },
              ];
            };
            readonly user: {
              columns: {
                readonly createdAt: {
                  readonly dataType: 'mysql/datetime';
                  readonly codecId: 'mysql/datetime@1';
                  readonly nullable: false;
                  readonly default: { readonly kind: 'function'; readonly expression: 'now()' };
                  readonly typeParams: { readonly precision: 3 };
                  readonly many: false;
                };
                readonly email: {
                  readonly dataType: 'mysql/varchar';
                  readonly codecId: 'sql/varchar@1';
                  readonly nullable: false;
                  readonly typeParams: { readonly length: 191 };
                  readonly many: false;
                };
                readonly id: {
                  readonly dataType: 'mysql/int';
                  readonly codecId: 'mysql/int@1';
                  readonly nullable: false;
                  readonly default: {
                    readonly kind: 'function';
                    readonly expression: 'autoincrement()';
                  };
                  readonly many: false;
                };
                readonly name: {
                  readonly dataType: 'mysql/varchar';
                  readonly codecId: 'sql/varchar@1';
                  readonly nullable: true;
                  readonly typeParams: { readonly length: 191 };
                  readonly many: false;
                };
                readonly nim: {
                  readonly dataType: 'mysql/varchar';
                  readonly codecId: 'sql/varchar@1';
                  readonly nullable: true;
                  readonly typeParams: { readonly length: 191 };
                  readonly many: false;
                };
                readonly password: {
                  readonly dataType: 'mysql/varchar';
                  readonly codecId: 'sql/varchar@1';
                  readonly nullable: true;
                  readonly typeParams: { readonly length: 191 };
                  readonly many: false;
                };
                readonly role: {
                  readonly dataType: 'mysql/varchar';
                  readonly codecId: 'sql/varchar@1';
                  readonly nullable: false;
                  readonly default: {
                    readonly kind: 'literal';
                    readonly value: DefaultLiteralValue<'sql/varchar@1', 'mahasiswa'>;
                  };
                  readonly typeParams: { readonly length: 191 };
                  readonly many: false;
                };
                readonly username: {
                  readonly dataType: 'mysql/varchar';
                  readonly codecId: 'sql/varchar@1';
                  readonly nullable: true;
                  readonly typeParams: { readonly length: 191 };
                  readonly many: false;
                };
              };
              primaryKey: { readonly columns: readonly ['id'] };
              uniques: readonly [{ readonly columns: readonly ['email'] }];
              indexes: readonly [];
              foreignKeys: readonly [];
            };
          };
        };
      };
    };
    readonly storageHash: StorageHash;
  }>,
  'roots' | 'domain'
> & {
  readonly target: 'mysql';
  readonly targetFamily: 'sql';
  readonly roots: {
    readonly post: { readonly namespace: '__unbound__' & NamespaceId; readonly model: 'Post' };
    readonly user: { readonly namespace: '__unbound__' & NamespaceId; readonly model: 'User' };
  };
  readonly domain: {
    readonly namespaces: {
      readonly __unbound__: {
        readonly models: {
          readonly Post: {
            readonly fields: {
              readonly authorId: {
                readonly nullable: false;
                readonly type: { readonly kind: 'scalar'; readonly codecId: 'mysql/int@1' };
              };
              readonly content: {
                readonly nullable: true;
                readonly type: {
                  readonly kind: 'scalar';
                  readonly codecId: 'sql/varchar@1';
                  readonly typeParams: { readonly length: 191 };
                };
              };
              readonly createdAt: {
                readonly nullable: false;
                readonly type: {
                  readonly kind: 'scalar';
                  readonly codecId: 'mysql/datetime@1';
                  readonly typeParams: { readonly precision: 3 };
                };
              };
              readonly id: {
                readonly nullable: false;
                readonly type: { readonly kind: 'scalar'; readonly codecId: 'mysql/int@1' };
              };
              readonly title: {
                readonly nullable: false;
                readonly type: {
                  readonly kind: 'scalar';
                  readonly codecId: 'sql/varchar@1';
                  readonly typeParams: { readonly length: 191 };
                };
              };
            };
            readonly relations: {
              readonly author: {
                readonly to: {
                  readonly namespace: '__unbound__' & NamespaceId;
                  readonly model: 'User';
                };
                readonly cardinality: 'N:1';
                readonly nullable: false;
                readonly on: {
                  readonly localFields: readonly ['authorId'];
                  readonly targetFields: readonly ['id'];
                };
              };
            };
            readonly storage: {
              readonly table: 'post';
              readonly namespaceId: '__unbound__';
              readonly fields: {
                readonly authorId: { readonly column: 'authorId' };
                readonly content: { readonly column: 'content' };
                readonly createdAt: { readonly column: 'createdAt' };
                readonly id: { readonly column: 'id' };
                readonly title: { readonly column: 'title' };
              };
            };
          };
          readonly User: {
            readonly fields: {
              readonly createdAt: {
                readonly nullable: false;
                readonly type: {
                  readonly kind: 'scalar';
                  readonly codecId: 'mysql/datetime@1';
                  readonly typeParams: { readonly precision: 3 };
                };
              };
              readonly email: {
                readonly nullable: false;
                readonly type: {
                  readonly kind: 'scalar';
                  readonly codecId: 'sql/varchar@1';
                  readonly typeParams: { readonly length: 191 };
                };
              };
              readonly id: {
                readonly nullable: false;
                readonly type: { readonly kind: 'scalar'; readonly codecId: 'mysql/int@1' };
              };
              readonly name: {
                readonly nullable: true;
                readonly type: {
                  readonly kind: 'scalar';
                  readonly codecId: 'sql/varchar@1';
                  readonly typeParams: { readonly length: 191 };
                };
              };
              readonly nim: {
                readonly nullable: true;
                readonly type: {
                  readonly kind: 'scalar';
                  readonly codecId: 'sql/varchar@1';
                  readonly typeParams: { readonly length: 191 };
                };
              };
              readonly password: {
                readonly nullable: true;
                readonly type: {
                  readonly kind: 'scalar';
                  readonly codecId: 'sql/varchar@1';
                  readonly typeParams: { readonly length: 191 };
                };
              };
              readonly role: {
                readonly nullable: false;
                readonly type: {
                  readonly kind: 'scalar';
                  readonly codecId: 'sql/varchar@1';
                  readonly typeParams: { readonly length: 191 };
                };
              };
              readonly username: {
                readonly nullable: true;
                readonly type: {
                  readonly kind: 'scalar';
                  readonly codecId: 'sql/varchar@1';
                  readonly typeParams: { readonly length: 191 };
                };
              };
            };
            readonly relations: {
              readonly posts: {
                readonly to: {
                  readonly namespace: '__unbound__' & NamespaceId;
                  readonly model: 'Post';
                };
                readonly cardinality: '1:N';
                readonly on: {
                  readonly localFields: readonly ['id'];
                  readonly targetFields: readonly ['authorId'];
                };
              };
            };
            readonly storage: {
              readonly table: 'user';
              readonly namespaceId: '__unbound__';
              readonly fields: {
                readonly createdAt: { readonly column: 'createdAt' };
                readonly email: { readonly column: 'email' };
                readonly id: { readonly column: 'id' };
                readonly name: { readonly column: 'name' };
                readonly nim: { readonly column: 'nim' };
                readonly password: { readonly column: 'password' };
                readonly role: { readonly column: 'role' };
                readonly username: { readonly column: 'username' };
              };
            };
          };
        };
      };
    };
  };
  readonly capabilities: {
    readonly sql: {
      readonly defaultInInsert: true;
      readonly enums: true;
      readonly foreignKeys: true;
      readonly jsonAgg: true;
      readonly jsonAggWithoutTruncation: true;
      readonly limit: true;
      readonly orderBy: true;
      readonly outerReferencesInDerivedTables: true;
    };
  };
  readonly extensions: {};
  readonly meta: {};
  readonly profileHash: ProfileHash;
};

export type Contract = ContractWithTypeMaps<ContractBase, TypeMaps>;

export type Namespaces = Contract['storage']['namespaces'];
